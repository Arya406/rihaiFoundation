// Run after "npx cap add": adds the permissions and the texts the phones show when asking.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const edit=(f,fn)=>{if(!existsSync(f))return;const a=readFileSync(f,'utf8'),b=fn(a);if(a!==b)writeFileSync(f,b)};

edit('android/app/src/main/AndroidManifest.xml',x=>{
  const add=['ACCESS_COARSE_LOCATION','ACCESS_FINE_LOCATION','FOREGROUND_SERVICE','FOREGROUND_SERVICE_LOCATION','POST_NOTIFICATIONS']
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
