// Run after "npx cap add": adds the permissions and the texts the phones show when asking.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const edit=(f,fn)=>{if(!existsSync(f))return;const a=readFileSync(f,'utf8'),b=fn(a);if(a!==b)writeFileSync(f,b)};

edit('android/app/src/main/AndroidManifest.xml',x=>{
  const add=['CAMERA','ACCESS_COARSE_LOCATION','ACCESS_FINE_LOCATION','FOREGROUND_SERVICE','FOREGROUND_SERVICE_LOCATION','POST_NOTIFICATIONS']
    .filter(p=>!x.includes(`android.permission.${p}"`))
    .map(p=>`    <uses-permission android:name="android.permission.${p}" />\n`).join('');
  return x.replace('</manifest>',add+'</manifest>').replace('android:allowBackup="true"','android:allowBackup="false"');
});

edit('ios/App/App/Info.plist',x=>{
  if(x.includes('NSLocationWhenInUseUsageDescription'))return x;
  const s=(k,v)=>`\t<key>${k}</key>\n\t<string>${v}</string>\n`;
  const add=s('NSLocationWhenInUseUsageDescription','मुलाकात की जगह चुनने और चालू विजिट में सेवा साथी का स्थान परिवार को दिखाने के लिए।')
    +s('NSLocationAlwaysAndWhenInUseUsageDescription','चालू विजिट में स्क्रीन बंद होने पर भी सेवा साथी का स्थान परिवार को दिखाने के लिए।')
    +s('NSCameraUsageDescription','पहचान पत्र, दस्तावेज़ और पहचान फ़ोटो लेने के लिए।')
    +s('NSPhotoLibraryUsageDescription','दस्तावेज़ या फ़ोटो चुनकर भेजने के लिए।')
    +'\t<key>UIBackgroundModes</key>\n\t<array>\n\t\t<string>location</string>\n\t</array>\n';
  const i=x.lastIndexOf('</dict>');
  return x.slice(0,i)+add+x.slice(i);
});
console.log('native settings added');

// Android's system recognizer controls the microphone and its permission prompt.
if(existsSync('android/app/src/main/AndroidManifest.xml')){
  const pkg=JSON.parse(readFileSync('capacitor.config.json','utf8')).appId;
  if(!/^com\.rihaifoundation\.app(\.test)?$/.test(pkg))throw Error('Check Android app ID');
  const dir='android/app/src/main/java/'+pkg.replaceAll('.','/')+'/';
  const main=dir+'MainActivity.java';
  if(!existsSync(main))throw Error('Check MainActivity before wiring voice input');
  edit(main,s=>{
    if(s.includes('registerPlugin(RihaiSpeech.class)'))return s;
    // Capacitor's own template already has onCreate: register the plugin just before super.onCreate.
    if(/super\.onCreate\(savedInstanceState\);/.test(s))return s.replace('super.onCreate(savedInstanceState);','registerPlugin(RihaiSpeech.class);\n        super.onCreate(savedInstanceState);');
    if(!/extends BridgeActivity\s*\{\s*\}/.test(s))throw Error('Review custom MainActivity first');
    return s.replace(/extends BridgeActivity\s*\{\s*\}/,`extends BridgeActivity {
    @Override public void onCreate(android.os.Bundle savedInstanceState) {
        registerPlugin(RihaiSpeech.class);
        super.onCreate(savedInstanceState);
    }
}`);
  });
  writeFileSync(dir+'RihaiSpeech.java',`package ${pkg};
import android.content.Intent;
import android.speech.RecognizerIntent;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.*;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
@CapacitorPlugin(name="RihaiSpeech")
public class RihaiSpeech extends Plugin {
    @PluginMethod public void speak(PluginCall call) {
        String lang=call.getString("locale", "hi-IN");
        if(!lang.matches("[a-z]{2,3}-IN")) { call.reject("Unsupported locale"); return; }
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS,1);
        try { startActivityForResult(call,intent,"speechDone"); }
        catch(Exception e){ call.reject("Speech unavailable"); }
    }
    @ActivityCallback private void speechDone(PluginCall call, ActivityResult result) {
        if(call==null)return;
        Intent data=result.getData();
        if(result.getResultCode()!=android.app.Activity.RESULT_OK || data==null){call.reject("Cancelled");return;}
        java.util.ArrayList<String> words=data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        if(words==null||words.isEmpty()){call.reject("No words");return;}
        JSObject out=new JSObject();out.put("text",words.get(0));call.resolve(out);
    }
}
`);
}
