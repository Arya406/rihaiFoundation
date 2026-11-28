(function () {
    'use strict';

    var INDIA_STATES_DISTRICTS = {
        "Andhra Pradesh": ["Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla", "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Markapuram", "NTR", "Nandyal", "Palnadu", "Parvathipuram Manyam", "Polavaram", "Prakasam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
        "Arunachal Pradesh": ["Anjaw", "Bichom", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Itanagar Capital Complex", "Kamle", "Keyi Panyor", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
        "Assam": ["Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Sribhumi", "Tamulpur", "Tinsukia", "Udalguri", "West Karbi Anglong"],
        "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
        "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Gaurela-Pendra-Marwahi", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Khairagarh-Chhuikhadan-Gandai", "Kondagaon", "Korba", "Korea", "Mahasamund", "Manendragarh-Chirmiri-Bharatpur", "Mohla-Manpur-Ambagarh Chowki", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sakti", "Sarangarh-Bilaigarh", "Sukma", "Surajpur", "Surguja"],
        "Goa": ["Kushavati", "North Goa", "South Goa"],
        "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad", "Vav-Tharad"],
        "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hansi", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
        "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
        "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"],
        "Karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"],
        "Kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
        "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Maihar", "Mandla", "Mandsaur", "Mauganj", "Morena", "Narmadapuram", "Narsinghpur", "Neemuch", "Niwari", "Pandhurna", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
        "Maharashtra": ["Ahilyanagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Chhatrapati Sambhajinagar", "Dharashiv", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
        "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
        "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "Eastern West Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
        "Mizoram": ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saitual", "Serchhip", "Siaha"],
        "Nagaland": ["Chumoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Meluri", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyu", "Tuensang", "Wokha", "Zunheboto"],
        "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
        "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Pathankot", "Patiala", "Rupnagar", "Sahibzada Ajit Singh Nagar", "Sangrur", "Shahid Bhagat Singh Nagar", "Sri Muktsar Sahib", "Tarn Taran"],
        "Rajasthan": ["Ajmer", "Alwar", "Balotra", "Banswara", "Baran", "Barmer", "Beawar", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Khairthal-Tijara", "Kota", "Kotputli-Behror", "Nagaur", "Pali", "Phalodi", "Pratapgarh", "Rajsamand", "Salumbar", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
        "Sikkim": ["Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"],
        "Tamil Nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
        "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"],
        "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
        "Uttar Pradesh": ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
        "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
        "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"],
        "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"],
        "Chandigarh": ["Chandigarh"],
        "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
        "Delhi": ["Central Delhi", "Central North Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Old Delhi", "Outer North Delhi", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
        "Jammu and Kashmir": ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
        "Ladakh": ["Changthang", "Drass", "Kargil", "Leh", "Nubra", "Sham", "Zanskar"],
        "Lakshadweep": ["Lakshadweep"],
        "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"]
    };

    function createModal() {
        if (document.getElementById('joinUsModalOverlay')) {
            return;
        }

        var stateOptions = '<option value="">Select State / UT</option>';
        Object.keys(INDIA_STATES_DISTRICTS).sort().forEach(function (state) {
            stateOptions += '<option value="' + state + '">' + state + '</option>';
        });

        var currentYear = new Date().getFullYear();
        var yearOptions = '<option value="">Select Year</option>';
        for (var y = currentYear; y >= 1900; y--) {
            yearOptions += '<option value="' + y + '">' + y + '</option>';
        }

        var modalHTML = '' +
            '<div id="joinUsModalOverlay" class="join-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="joinModalTitle" style="display:none;">' +
            '  <div class="join-modal-box">' +
            '    <button type="button" class="join-modal-close" id="joinModalClose" aria-label="Close modal">&times;</button>' +
            '    <div class="contact-form">' +
            '      <div class="section-title">' +
            '        <span id="joinModalSubtitle" class="section-sub-title">Volunteer With Us</span>' +
            '        <h2 id="joinModalTitle">Join as a Volunteer</h2>' +
            '      </div>' +
            '      <form id="joinUsVolunteerForm" novalidate>' +
            '        <div class="row">' +
            '          <div class="form-group col-md-12 mb-4">' +
            '            <div class="join-radio-inline">' +
            '              <label class="join-radio-label"><input type="radio" name="joinType" value="volunteer" checked> Volunteer With Us</label>' +
            '              <label class="join-radio-label"><input type="radio" name="joinType" value="advocate"> Advocate With Us</label>' +
            '            </div>' +
            '          </div>' +
            '          <div class="form-group col-md-12 mb-4">' +
            '            <label for="joinName">Full Name *</label>' +
            '            <input type="text" id="joinName" name="name" class="form-control" placeholder="Enter your full name" required>' +
            '          </div>' +
            '          <div class="form-group col-md-6 mb-4">' +
            '            <label for="joinState">State *</label>' +
            '            <select id="joinState" name="state" class="form-control" required>' + stateOptions + '</select>' +
            '          </div>' +
            '          <div class="form-group col-md-6 mb-4">' +
            '            <label for="joinDistrict">District *</label>' +
            '            <select id="joinDistrict" name="district" class="form-control" required disabled>' +
            '              <option value="">Select State First</option>' +
            '            </select>' +
            '          </div>' +
            '          <div class="form-group col-md-12 mb-4">' +
            '            <label for="joinPhone">Phone Number *</label>' +
            '            <input type="tel" id="joinPhone" name="phone" class="form-control" placeholder="Enter 10-digit mobile number" maxlength="15" required>' +
            '          </div>' +
            '          <div id="joinBatchYearGroup" class="form-group col-md-12 mb-4 join-batch-group" aria-hidden="true">' +
            '            <label for="joinBatchYear">LLB Batch Year *</label>' +
            '            <select id="joinBatchYear" name="batchYear" class="form-control" disabled>' + yearOptions + '</select>' +
            '          </div>' +
            '          <div class="col-md-12">' +
            '            <div id="joinFormError" class="join-form-error" style="display:none;"></div>' +
            '            <button type="submit" class="btn-default">Submit Application</button>' +
            '          </div>' +
            '        </div>' +
            '      </form>' +
            '    </div>' +
            '    <div id="joinFormSuccess" class="join-form-success" style="display:none;">' +
            '      <div class="join-success-icon"><i class="fa-solid fa-circle-check"></i></div>' +
            '      <h3>Thank You for Stepping Up!</h3>' +
            '      <p id="joinSuccessSummary"></p>' +
            '      <div class="join-success-actions">' +
            '        <a id="joinWhatsAppSendBtn" href="#" target="_blank" rel="noopener" class="btn-default btn-highlighted">Send via WhatsApp</a>' +
            '        <button type="button" id="joinResetBtn" class="join-secondary-btn">Submit Another</button>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</div>';

        var wrapper = document.createElement('div');
        wrapper.innerHTML = modalHTML;
        document.body.appendChild(wrapper.firstChild);

        bindModalEvents();
    }

    function openModal() {
        createModal();
        var overlay = document.getElementById('joinUsModalOverlay');
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Close mobile slicknav menu if open
        if (window.jQuery && window.jQuery('.slicknav_nav').is(':visible')) {
            window.jQuery('.slicknav_btn').trigger('click');
        }

        setTimeout(function () {
            overlay.classList.add('active');
            var nameInput = document.getElementById('joinName');
            if (nameInput) nameInput.focus();
        }, 10);
    }

    function closeModal() {
        var overlay = document.getElementById('joinUsModalOverlay');
        if (!overlay) return;
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(function () {
            overlay.style.display = 'none';
        }, 200);
    }

    function bindModalEvents() {
        var overlay = document.getElementById('joinUsModalOverlay');
        var closeBtn = document.getElementById('joinModalClose');
        var subtitleEl = document.getElementById('joinModalSubtitle');
        var titleEl = document.getElementById('joinModalTitle');
        var stateSelect = document.getElementById('joinState');
        var districtSelect = document.getElementById('joinDistrict');
        var batchGroup = document.getElementById('joinBatchYearGroup');
        var batchSelect = document.getElementById('joinBatchYear');
        var form = document.getElementById('joinUsVolunteerForm');
        var errorBox = document.getElementById('joinFormError');
        var successBox = document.getElementById('joinFormSuccess');
        var resetBtn = document.getElementById('joinResetBtn');
        var joinTypeRadios = form.querySelectorAll('input[name="joinType"]');

        function updateJoinTypeUI(type) {
            errorBox.style.display = 'none';
            if (type === 'advocate') {
                subtitleEl.textContent = 'Advocate With Us';
                titleEl.textContent = 'Join as an Advocate';
                batchGroup.classList.add('is-visible');
                batchGroup.setAttribute('aria-hidden', 'false');
                batchSelect.disabled = false;
                batchSelect.required = true;
            } else {
                subtitleEl.textContent = 'Volunteer With Us';
                titleEl.textContent = 'Join as a Volunteer';
                batchGroup.classList.remove('is-visible');
                batchGroup.setAttribute('aria-hidden', 'true');
                batchSelect.required = false;
                batchSelect.disabled = true;
                batchSelect.value = '';
            }
        }

        function resetToVolunteer() {
            form.reset();
            var volunteerRadio = form.querySelector('input[name="joinType"][value="volunteer"]');
            if (volunteerRadio) volunteerRadio.checked = true;
            updateJoinTypeUI('volunteer');
            districtSelect.innerHTML = '<option value="">Select State First</option>';
            districtSelect.disabled = true;
        }

        Array.prototype.forEach.call(joinTypeRadios, function (radio) {
            radio.addEventListener('change', function () {
                updateJoinTypeUI(this.value);
            });
        });

        closeBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.style.display === 'flex') {
                closeModal();
            }
        });

        stateSelect.addEventListener('change', function () {
            var selectedState = this.value;
            districtSelect.innerHTML = '';
            if (!selectedState || !INDIA_STATES_DISTRICTS[selectedState]) {
                districtSelect.innerHTML = '<option value="">Select State First</option>';
                districtSelect.disabled = true;
                return;
            }
            var districts = INDIA_STATES_DISTRICTS[selectedState];
            var options = '<option value="">Select District</option>';
            districts.forEach(function (d) {
                options += '<option value="' + d + '">' + d + '</option>';
            });
            districtSelect.innerHTML = options;
            districtSelect.disabled = false;
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            errorBox.style.display = 'none';

            var selectedTypeRadio = form.querySelector('input[name="joinType"]:checked');
            var joinType = selectedTypeRadio ? selectedTypeRadio.value : 'volunteer';
            var name = document.getElementById('joinName').value.trim();
            var state = stateSelect.value.trim();
            var district = districtSelect.value.trim();
            var phone = document.getElementById('joinPhone').value.trim();
            var batchYear = batchSelect.value.trim();

            if (!name) {
                showError('Please enter your full name.');
                return;
            }
            if (!state) {
                showError('Please select your state.');
                return;
            }
            if (!district) {
                showError('Please select your district.');
                return;
            }
            var digitsOnly = phone.replace(/\D/g, '');
            if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
                showError('Please enter a valid 10-digit mobile number starting with 6-9.');
                return;
            }
            if (joinType === 'advocate' && !batchYear) {
                showError('Please select your LLB batch year.');
                return;
            }

            var submitBtn = form.querySelector('button[type="submit"]');
            var originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Application';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting...';
            }

            var payloadObj = {
                formType: joinType,
                fullName: name,
                state: state,
                district: district,
                phone: digitsOnly,
                page: window.location.pathname
            };
            if (joinType === 'advocate') {
                payloadObj.batchYear = batchYear;
            }
            var payload = new URLSearchParams(payloadObj);

            fetch(SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: payload
            }).then(function () {
                var roleLabel = joinType === 'advocate' ? 'an Advocate' : 'a Volunteer';
                var messageText =
                    'Hello Rihai Foundation, I would like to join as ' + roleLabel + ':\n' +
                    'Name: ' + name + '\n' +
                    'State: ' + state + '\n' +
                    'District: ' + district + '\n' +
                    'Phone: ' + digitsOnly +
                    (joinType === 'advocate' ? '\nLLB Batch Year: ' + batchYear : '');

                var waUrl = 'https://wa.me/917906996070?text=' + encodeURIComponent(messageText);

                document.getElementById('joinSuccessSummary').textContent =
                    'Thank you, ' + name + '! Your ' + joinType + ' application (' + district + ', ' + state +
                    (joinType === 'advocate' ? ' | LLB Batch: ' + batchYear : '') + ') has been submitted.';
                document.getElementById('joinWhatsAppSendBtn').setAttribute('href', waUrl);

                resetToVolunteer();
                form.style.display = 'none';
                successBox.style.display = 'block';
            }).catch(function () {
                showError('Something went wrong. Please try again or contact us on WhatsApp.', true);
            }).finally(function () {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            });
        });

        resetBtn.addEventListener('click', function () {
            resetToVolunteer();
            errorBox.style.display = 'none';
            successBox.style.display = 'none';
            form.style.display = 'block';
        });

        function showError(msg, brandStyle) {
            errorBox.textContent = msg;
            if (brandStyle) {
                errorBox.style.color = '#9F4D3B';
                errorBox.style.backgroundColor = '#FDF4F2';
                errorBox.style.borderColor = '#9F4D3B';
            } else {
                errorBox.style.color = '';
                errorBox.style.backgroundColor = '';
                errorBox.style.borderColor = '';
            }
            errorBox.style.display = 'block';
        }
    }

    // Delegate click events for any Join Us button on the page (desktop header, mobile SlickNav, floating CTA)
    document.addEventListener('click', function (e) {
        var trigger = e.target.closest('.btn-join-us, .floating-join-us-btn, a[href="#joinUsModal"]');
        if (trigger) {
            e.preventDefault();
            openModal();
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createModal);
    } else {
        createModal();
    }
})();

