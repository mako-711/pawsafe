// ===== DB: localStorage wrapper =====
const DB = {
  get: k => { try { return JSON.parse(localStorage.getItem('pawsafe_'+k)) || [] } catch { return [] } },
  set: (k,v) => localStorage.setItem('pawsafe_'+k, JSON.stringify(v)),
  getObj: k => { try { return JSON.parse(localStorage.getItem('pawsafe_'+k)) || {} } catch { return {} } },
  setObj: (k,v) => localStorage.setItem('pawsafe_'+k, JSON.stringify(v))
};

// ===== AUTH =====
const ADMIN_PASSWORD = '1419';
let currentUser = null;

function switchAuthTab(tab) {
  ['login','register','admin'].forEach(t => {
    document.getElementById('tab-'+t).style.display = t===tab?'block':'none';
  });
  document.querySelectorAll('.auth-tab').forEach((el,i) => {
    el.classList.toggle('active', ['login','register','admin'][i]===tab);
  });
  hideAuthError();
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  el.textContent = msg; el.style.display = 'block';
}
function hideAuthError() { document.getElementById('auth-error').style.display='none'; }

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if (!email || !pass) { showAuthError('Please fill in all fields.'); return; }
  const users = DB.get('users');
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { showAuthError('Invalid email or password.'); return; }
  loginUser(user);
}

function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass = document.getElementById('reg-pass').value;
  if (!name || !email || !pass) { showAuthError('Please fill in all fields.'); return; }
  if (pass.length < 6) { showAuthError('Password must be at least 6 characters.'); return; }
  const users = DB.get('users');
  if (users.find(u => u.email === email)) { showAuthError('Email already registered.'); return; }
  const user = { id: Date.now(), name, email, password: pass, role: 'user', joined: new Date().toLocaleDateString() };
  users.push(user);
  DB.set('users', users);
  loginUser(user);
}

function doAdminLogin() {
  const pass = document.getElementById('admin-pass').value;
  if (pass !== ADMIN_PASSWORD) { showAuthError('Incorrect admin password.'); return; }
  loginUser({ id: 0, name: 'Admin', email: 'admin@pawsafe.com', role: 'admin', joined: '—' });
}

function loginUser(user) {
  currentUser = user;
  sessionStorage.setItem('pawsafe_session', JSON.stringify(user));
  document.getElementById('auth-screen').classList.remove('visible');
  document.getElementById('app').classList.add('visible');
  const initials = user.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('user-avatar').textContent = initials;
  document.getElementById('user-name-display').textContent = user.name;
  document.getElementById('user-role-display').textContent = user.role === 'admin' ? '⭐ Administrator' : 'Member';
  document.getElementById('topbar-user-badge').textContent = user.name + (user.role==='admin'?' 🔐':'');
  if (user.role === 'admin') {
    document.getElementById('admin-nav-btn').style.display = 'flex';
  }
  initData();
  renderAll();
  toast('Welcome back, '+user.name+'! 🐾', 'success');
}

function doLogout() {
  currentUser = null;
  sessionStorage.removeItem('pawsafe_session');
  document.getElementById('app').classList.remove('visible');
  document.getElementById('auth-screen').classList.add('visible');
  document.getElementById('admin-nav-btn').style.display = 'none';
}

// ===== SEED DATA =====
function seedData() {
  const animals = [
    {id:'#001',name:'Max',species:'Dog',breed:'Labrador',age:'3 years',gender:'Male',status:'In Shelter',chip:'MC-1001',photo:''},
    {id:'#002',name:'Luna',species:'Cat',breed:'Persian',age:'2 years',gender:'Female',status:'Adopted',chip:'MC-1002',photo:''},
    {id:'#003',name:'Bruno',species:'Dog',breed:'German Shepherd',age:'5 years',gender:'Male',status:'Rescued',chip:'MC-1003',photo:''},
    {id:'#004',name:'Mochi',species:'Cat',breed:'Siamese',age:'1 year',gender:'Female',status:'In Shelter',chip:'MC-1004',photo:''},
    {id:'#005',name:'Koko',species:'Dog',breed:'Poodle',age:'4 years',gender:'Female',status:'Adopted',chip:'MC-1005',photo:''},
    {id:'#006',name:'Rio',species:'Bird',breed:'Parakeet',age:'1 year',gender:'Unknown',status:'Rescued',chip:'MC-1006',photo:''},
    {id:'#007',name:'Charlie',species:'Dog',breed:'Beagle',age:'2 years',gender:'Male',status:'In Shelter',chip:'MC-1007',photo:''},
    {id:'#008',name:'Lily',species:'Cat',breed:'Tabby',age:'3 years',gender:'Female',status:'In Shelter',chip:'MC-1008',photo:''}
  ];
  const incidents = [
    {id:'#INC01',animal:'Max',rescuer:'Ali Hassan',location:'Ring Road',date:'2024-03-10',condition:'Injured'},
    {id:'#INC02',animal:'Luna',rescuer:'Sara Khan',location:'University Road',date:'2024-03-12',condition:'Stable'},
    {id:'#INC03',animal:'Bruno',rescuer:'Usman Baig',location:'Hayatabad Ph5',date:'2024-03-15',condition:'Critical'},
    {id:'#INC04',animal:'Mochi',rescuer:'Ali Hassan',location:'Saddar Bazar',date:'2024-03-18',condition:'Healthy'},
    {id:'#INC05',animal:'Rio',rescuer:'Sara Khan',location:'Gulbahar',date:'2024-03-20',condition:'Stable'}
  ];
  const rescuers = [
    {id:'#R01',name:'Ali Hassan',phone:'0312-1234567',area:'Hayatabad',status:'Active',rescues:'24'},
    {id:'#R02',name:'Sara Khan',phone:'0300-7654321',area:'University Road',status:'Active',rescues:'18'},
    {id:'#R03',name:'Usman Baig',phone:'0333-9876543',area:'Saddar',status:'Active',rescues:'31'},
    {id:'#R04',name:'Zara Malik',phone:'0345-1122334',area:'Gulbahar',status:'Inactive',rescues:'9'}
  ];
  const locations = [
    {id:'#L01',area:'Ring Road',city:'Peshawar',lat:'34.0120',lng:'71.5820'},
    {id:'#L02',area:'University Road',city:'Peshawar',lat:'34.0180',lng:'71.5460'},
    {id:'#L03',area:'Hayatabad Ph5',city:'Peshawar',lat:'33.9980',lng:'71.4950'},
    {id:'#L04',area:'Saddar Bazar',city:'Peshawar',lat:'34.0040',lng:'71.5640'},
    {id:'#L05',area:'Gulbahar',city:'Peshawar',lat:'34.0270',lng:'71.5540'}
  ];
  const health = [
    {id:'#H01',animal:'Max',diagnosis:'Mange',treatment:'Medicated Bath',vet:'Dr. Ahmed',date:'2024-03-11',status:'Recovered'},
    {id:'#H02',animal:'Bruno',diagnosis:'Fracture',treatment:'Splint & Rest',vet:'Dr. Fatima',date:'2024-03-16',status:'Ongoing'},
    {id:'#H03',animal:'Luna',diagnosis:'Malnutrition',treatment:'Diet Supplement',vet:'Dr. Ahmed',date:'2024-03-13',status:'Recovered'},
    {id:'#H04',animal:'Mochi',diagnosis:'Eye Infection',treatment:'Eye Drops',vet:'Dr. Fatima',date:'2024-03-19',status:'Recovered'},
    {id:'#H05',animal:'Charlie',diagnosis:'Kennel Cough',treatment:'Antibiotics',vet:'Dr. Ahmed',date:'2024-03-22',status:'Ongoing'}
  ];
  const vaccinations = [
    {id:'#V01',animal:'Max',vaccine:'Rabies',date:'2024-03-12',next:'2025-03-12',vet:'Dr. Ahmed'},
    {id:'#V02',animal:'Luna',vaccine:'FVRCP',date:'2024-03-14',next:'2025-03-14',vet:'Dr. Fatima'},
    {id:'#V03',animal:'Bruno',vaccine:'Rabies',date:'2024-03-17',next:'2025-03-17',vet:'Dr. Ahmed'},
    {id:'#V04',animal:'Charlie',vaccine:'DHPP',date:'2024-03-23',next:'2025-03-23',vet:'Dr. Fatima'}
  ];
  const shelters = [
    {id:'#S01',name:'PawSafe Central',city:'Peshawar',capacity:'60',current:'38',contact:'0312-0001111'},
    {id:'#S02',name:'Hope Haven',city:'Mardan',capacity:'40',current:'22',contact:'0300-2223333'},
    {id:'#S03',name:'Animal Refuge',city:'Nowshera',capacity:'30',current:'15',contact:'0333-4445555'},
    {id:'#S04',name:'Second Chance',city:'Peshawar',capacity:'50',current:'30',contact:'0345-6667777'}
  ];
  const kennels = [
    {id:'#K01',num:'K-01',shelter:'PawSafe Central',size:'Large',status:'Occupied',animal:'Max'},
    {id:'#K02',num:'K-02',shelter:'PawSafe Central',size:'Medium',status:'Occupied',animal:'Mochi'},
    {id:'#K03',num:'K-03',shelter:'PawSafe Central',size:'Small',status:'Vacant',animal:'—'},
    {id:'#K04',num:'K-04',shelter:'Hope Haven',size:'Large',status:'Occupied',animal:'Bruno'},
    {id:'#K05',num:'K-05',shelter:'Hope Haven',size:'Medium',status:'Vacant',animal:'—'},
    {id:'#K06',num:'K-06',shelter:'Second Chance',size:'Medium',status:'Occupied',animal:'Charlie'}
  ];
  const adopters = [
    {id:'#AD01',name:'Hina Qureshi',email:'hina@mail.com',phone:'0312-1111111',city:'Peshawar',status:'Approved'},
    {id:'#AD02',name:'Tariq Shah',email:'tariq@mail.com',phone:'0300-2222222',city:'Mardan',status:'Approved'},
    {id:'#AD03',name:'Amna Bibi',email:'amna@mail.com',phone:'0333-3333333',city:'Peshawar',status:'Pending'},
    {id:'#AD04',name:'Faisal Yousaf',email:'faisal@mail.com',phone:'0345-4444444',city:'Nowshera',status:'Approved'}
  ];
  const adoptions = [
    {id:'#A01',animal:'Luna',adopter:'Hina Qureshi',date:'2024-03-20',status:'Completed'},
    {id:'#A02',animal:'Koko',adopter:'Tariq Shah',date:'2024-03-22',status:'Completed'},
    {id:'#A03',animal:'Lily',adopter:'Amna Bibi',date:'2024-03-25',status:'Pending'},
    {id:'#A04',animal:'Max',adopter:'Faisal Yousaf',date:'2024-03-28',status:'Pending'}
  ];
  const followups = [
    {id:'#F01',adoption:'#A01',date:'2024-04-05',outcome:'Good',notes:'Luna is happy and healthy.'},
    {id:'#F02',adoption:'#A02',date:'2024-04-08',outcome:'Good',notes:'Koko adjusting well.'},
    {id:'#F03',adoption:'#A03',date:'2024-04-12',outcome:'Concern Raised',notes:'Lily seems stressed.'},
    {id:'#F04',adoption:'#A04',date:'2024-04-15',outcome:'No Response',notes:'No answer to calls.'}
  ];
  const reviews = [
    {id:1,user:'Hina Qureshi',initials:'HQ',rating:5,text:'PawSafe is doing incredible work! Adopted my Luna here and she is the best. The staff are so caring and professional. Highly recommend!',date:'2024-03-25',likes:12,likedBy:[]},
    {id:2,user:'Tariq Shah',initials:'TS',rating:4,text:'Very well organized system. The adoption process was smooth. Would love to see more animals available for adoption. Keep up the great work!',date:'2024-03-28',likes:8,likedBy:[]},
    {id:3,user:'Dr. Fatima',initials:'DF',rating:5,text:'As a vet who works with PawSafe, I am proud of how the health records are maintained. This tracker system makes our job so much easier.',date:'2024-04-02',likes:15,likedBy:[]}
  ];
  const activity = [
    {text:'Max rescued from Ring Road',time:'2 hours ago',type:'rescue'},
    {text:'Luna adopted by Hina Qureshi',time:'1 day ago',type:'adoption'},
    {text:'Bruno health record updated',time:'2 days ago',type:'health'},
    {text:'New rescuer Zara Malik registered',time:'3 days ago',type:'admin'},
    {text:'PawSafe Central shelter at 63% capacity',time:'4 days ago',type:'shelter'}
  ];
  const emergencies = [
    {id:'#SOS001',desc:'Injured dog, limping badly, cannot walk',location:'Ring Road near Qissa Khwani',priority:'Critical',species:'Dog',contact:'0312-9988776',notes:'Brown colored, medium size, appears to have a broken leg',reportedBy:'Ali Hassan',reportedAt:'2024-04-01 09:15',timestamp:1711955700000,status:'Dispatched',assignedTo:'Usman Baig',dispatchNote:'Take the van and first aid kit',resolvedAt:null},
    {id:'#SOS002',desc:'Kitten stuck on rooftop, crying for hours',location:'Saddar Bazar near Bank Road',priority:'High',species:'Cat',contact:'0300-5544332',notes:'Orange tabby kitten, very small, around 3rd floor level',reportedBy:'Sara Khan',reportedAt:'2024-04-02 14:30',timestamp:1712054400000,status:'Pending',assignedTo:null,dispatchNote:'',resolvedAt:null},
    {id:'#SOS003',desc:'Dog hit by vehicle, bleeding',location:'GT Road Nowshera',priority:'Critical',species:'Dog',contact:'—',notes:'Black and white dog, unconscious on roadside',reportedBy:'Anonymous',reportedAt:'2024-04-03 08:00',timestamp:1712131200000,status:'Resolved',assignedTo:'Ali Hassan',dispatchNote:'Rush immediately',resolvedAt:'2024-04-03 09:45'}
  ];
  const notifications = [
    {id:1711955700001,title:'🆘 New Emergency SOS — Critical',body:'Injured dog, limping badly at Ring Road near Qissa Khwani | Reported by: Ali Hassan',time:'3 days ago',timestamp:1711955700001,read:false,emergencyId:'#SOS001'},
    {id:1712054400001,title:'🆘 New Emergency SOS — High',body:'Kitten stuck on rooftop at Saddar Bazar | Reported by: Sara Khan',time:'2 days ago',timestamp:1712054400001,read:false,emergencyId:'#SOS002'}
  ];
  DB.set('animals',animals); DB.set('incidents',incidents);
  DB.set('rescuers',rescuers); DB.set('locations',locations); DB.set('health',health);
  DB.set('vaccinations',vaccinations); DB.set('shelters',shelters); DB.set('kennels',kennels);
  DB.set('adopters',adopters); DB.set('adoptions',adoptions); DB.set('followups',followups);
  DB.set('reviews',reviews); DB.set('activity',activity);
  DB.set('rescuephotos',[]); DB.set('adopterphotos',[]);
  const lostfound = [
    {id:'#LP001',type:'lost',petName:'Simba',species:'Cat',breed:'Orange tabby, fluffy tail',dateLost:'2024-04-01',location:'Hayatabad Phase 4, near Masjid',description:'Simba is very friendly, wears a red collar with a bell. He went missing after the evening. Please call if you see him!',ownerName:'Nadia Rehman',contact:'0312-7788990',photo:null,reportedBy:'Nadia Rehman',postedAt:'2024-04-01 10:00',timestamp:1711958400000,status:'published',matchedWith:null},
    {id:'#LP002',type:'lost',petName:'Bruno',species:'Dog',breed:'Black Labrador, large',dateLost:'2024-04-02',location:'University Road near Peshawar University Gate 1',description:'Bruno ran out during thunderstorm. He has a blue ID tag. Very gentle dog, responds to his name.',ownerName:'Ahmed Farouk',contact:'0300-1122334',photo:null,reportedBy:'Ahmed Farouk',postedAt:'2024-04-02 08:30',timestamp:1712046000000,status:'published',matchedWith:null},
    {id:'#FP001',type:'found',petName:'Unknown white cat',species:'Cat',breed:'White, short hair, green eyes',dateFound:'2024-04-02',location:'Saddar Bazar near Bank Road',description:'Found a friendly white cat sitting outside a shop. It seems well-fed and groomed so likely has an owner. Currently keeping it safe.',finderName:'Zara Malik',contact:'0345-5566778',photo:null,reportedBy:'Zara Malik',postedAt:'2024-04-02 15:00',timestamp:1712070000000,status:'published',matchedWith:null},
    {id:'#LP003',type:'lost',petName:'Coco',species:'Dog',breed:'Golden Pomeranian, small',dateLost:'2024-04-03',location:'Gulbahar Colony Block C',description:'Coco is very small, very fluffy and golden. She has a pink collar. She is scared of strangers so approach gently.',ownerName:'Maryam Iqbal',contact:'0333-9988776',photo:null,reportedBy:'Maryam Iqbal',postedAt:'2024-04-03 09:00',timestamp:1712134800000,status:'pending',matchedWith:null}
  ];
  DB.set('lostfound', lostfound);
  DB.set('emergencies',emergencies); DB.set('notifications',notifications);
}

function initData() {
  if (!DB.get('animals').length) seedData();
}

// ===== RENDER FUNCTIONS =====
function renderAll() {
  renderAnimals(); renderIncidents(); renderLocations();
  renderHealth(); renderVaccinations(); renderRescuers(); renderShelters();
  renderKennels(); renderAdopters(); renderAdoptions(); renderFollowups();
  renderReviews(); renderEmergencies(); renderLostFound(); updateStats(); updateActivity();
  updateNotifBadge(); updateLFBadge(); renderNotifPanel();
  if (currentUser?.role === 'admin') renderAdmin();
}

function badge(text, cls) { return `<span class="badge ${cls}">${text}</span>`; }
function statusBadge(s) {
  const m = {Rescued:'badge-orange','In Shelter':'badge-blue',Adopted:'badge-green',Deceased:'badge-gray',
    Stable:'badge-blue',Injured:'badge-orange',Critical:'badge-red',Healthy:'badge-green',
    Active:'badge-green',Inactive:'badge-gray',Approved:'badge-green',Pending:'badge-orange',Rejected:'badge-red',
    Completed:'badge-green',Cancelled:'badge-gray',Ongoing:'badge-orange',Recovered:'badge-green',
    Good:'badge-green','Concern Raised':'badge-orange','No Response':'badge-gray',
    Occupied:'badge-blue',Vacant:'badge-green','Under Maintenance':'badge-gray'};
  return badge(s, m[s]||'badge-gray');
}
function actionBtns(key, id, page) {
  return `<button class="btn btn-danger btn-sm" onclick="deleteRecord('${key}','${id}','${page}')">🗑️</button>`;
}

function renderTable(tbodyId, rows) {
  document.getElementById(tbodyId).innerHTML = rows.join('');
}

function renderAnimals() {
  const data = DB.get('animals');
  renderTable('animals-tbody', data.map(a => `<tr>
    <td>${a.id}</td>
    <td><div class="animal-row-img-ph">${a.species==='Dog'?'🐕':a.species==='Cat'?'🐈':a.species==='Bird'?'🐦':'🐾'}</div></td>
    <td><b>${a.name}</b></td><td>${a.species}</td><td>${a.breed}</td><td>${a.age}</td><td>${a.gender}</td>
    <td>${statusBadge(a.status)}</td><td>${a.chip}</td>
    <td>${actionBtns('animals',a.id,'animals')}</td>
  </tr>`));
}

// ===== PHOTO SYSTEM =====
// Incident rescue photos stored as: DB.get('rescuephotos') = [{incidentId, photos:[{data,name,ts}]}]
// Adopter pet photos stored as: DB.get('adpterphotos') = [{adopterId, photos:[{data,caption,type,ts}]}]

let pendingIncidentPhotos = []; // base64 photos staged before saving incident

function handleIncidentPhotoUpload(e) {
  const files = Array.from(e.target.files);
  const preview = document.getElementById('inc-photo-preview');
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = ev => {
      const data = ev.target.result;
      pendingIncidentPhotos.push({data, name: file.name, ts: new Date().toLocaleString()});
      const div = document.createElement('div');
      div.style.cssText = 'position:relative;border-radius:10px;overflow:hidden;aspect-ratio:1;border:2px solid var(--border)';
      div.innerHTML = `<img src="${data}" style="width:100%;height:100%;object-fit:cover">`;
      preview.appendChild(div);
    };
    reader.readAsDataURL(file);
  });
}

function saveIncidentPhotos(incidentId) {
  if (!pendingIncidentPhotos.length) return;
  const all = DB.get('rescuephotos');
  const existing = all.find(r => r.incidentId === incidentId);
  if (existing) {
    existing.photos.push(...pendingIncidentPhotos);
  } else {
    all.push({incidentId, photos:[...pendingIncidentPhotos]});
  }
  DB.set('rescuephotos', all);
  pendingIncidentPhotos = [];
  document.getElementById('inc-photo-preview').innerHTML = '';
}

function getIncidentPhotos(incidentId) {
  const all = DB.get('rescuephotos');
  const rec = all.find(r => r.incidentId === incidentId);
  return rec ? rec.photos : [];
}

function openIncidentPhotos(incidentId, animalName) {
  const photos = getIncidentPhotos(incidentId);
  document.getElementById('photo-viewer-title').textContent = `📸 Rescue Photos — ${animalName} (${incidentId})`;
  const content = document.getElementById('photo-viewer-content');
  if (!photos.length) {
    content.innerHTML = `<div style="text-align:center;padding:30px;color:var(--text-l)">
      <div style="font-size:2.5rem;margin-bottom:10px">📷</div>
      <p style="font-weight:600">No rescue photos yet</p>
      <p style="font-size:.82rem;margin-top:4px">Photos can be added when logging an incident</p>
    </div>`;
  } else {
    content.innerHTML = `<div style="margin-bottom:10px;font-size:.83rem;color:var(--text-l);font-weight:600">${photos.length} photo${photos.length!==1?'s':''} uploaded at time of rescue</div>
    <div class="photo-gallery">${photos.map((p,i)=>`
      <div class="photo-item">
        <img src="${p.data}" alt="Rescue photo ${i+1}">
        <div class="photo-item-label">📸 ${p.ts||'Rescue photo'}</div>
        <button class="photo-item-del" onclick="deleteIncidentPhoto('${incidentId}',${i});openIncidentPhotos('${incidentId}','${animalName}')">✕</button>
      </div>`).join('')}
    </div>
    <div style="margin-top:14px">
      <div class="photo-upload-zone" onclick="document.getElementById('inc-extra-upload').click()">
        <input type="file" id="inc-extra-upload" accept="image/*" multiple style="display:none" onchange="addExtraRescuePhoto(event,'${incidentId}','${animalName}')">
        <div class="upload-icon">📷</div>
        <p>Add more rescue photos</p>
      </div>
    </div>`;
  }
  openModal('photo-viewer-modal');
}

function addExtraRescuePhoto(e, incidentId, animalName) {
  const files = Array.from(e.target.files);
  const all = DB.get('rescuephotos');
  let rec = all.find(r => r.incidentId === incidentId);
  if (!rec) { rec = {incidentId, photos:[]}; all.push(rec); }
  let loaded = 0;
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = ev => {
      rec.photos.push({data: ev.target.result, name: file.name, ts: new Date().toLocaleString()});
      loaded++;
      if (loaded === files.length) {
        DB.set('rescuephotos', all);
        renderIncidents();
        openIncidentPhotos(incidentId, animalName);
        toast(`${files.length} photo${files.length!==1?'s':''} added! 📸`, 'success');
      }
    };
    reader.readAsDataURL(file);
  });
}

function deleteIncidentPhoto(incidentId, idx) {
  const all = DB.get('rescuephotos');
  const rec = all.find(r => r.incidentId === incidentId);
  if (rec) { rec.photos.splice(idx,1); DB.set('rescuephotos', all); renderIncidents(); }
}

// Adopter photos
let adoptionPhotoBase64 = null;

function openAdoptionPhotoUpload(adopterId, adopterName) {
  document.getElementById('adoption-photo-adopter-id').value = adopterId;
  document.getElementById('adoption-photo-modal-title').textContent = `📸 Add Photo — ${adopterName}`;
  document.getElementById('adoption-photo-caption').value = '';
  document.getElementById('adoption-photo-preview-box').style.display = 'none';
  document.getElementById('adoption-photo-upload-icon').textContent = '📷';
  document.getElementById('adoption-photo-upload-text').textContent = 'Click to choose a photo';
  document.getElementById('adoption-photo-file').value = '';
  adoptionPhotoBase64 = null;
  selectAdoptionPhotoType('adoption_day', document.getElementById('tab-adoption-day'));
  openModal('adoption-photo-modal');
}

function selectAdoptionPhotoType(type, el) {
  document.getElementById('adoption-photo-type').value = type;
  document.querySelectorAll('.photo-type-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function previewAdoptionPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    adoptionPhotoBase64 = ev.target.result;
    const box = document.getElementById('adoption-photo-preview-box');
    document.getElementById('adoption-photo-preview-img').src = adoptionPhotoBase64;
    box.style.display = 'block';
    document.getElementById('adoption-photo-upload-icon').textContent = '✅';
    document.getElementById('adoption-photo-upload-text').textContent = file.name;
  };
  reader.readAsDataURL(file);
}

function saveAdoptionPhoto() {
  if (!adoptionPhotoBase64) { toast('Please select a photo first', 'error'); return; }
  const adopterId = document.getElementById('adoption-photo-adopter-id').value;
  const type = document.getElementById('adoption-photo-type').value;
  const caption = document.getElementById('adoption-photo-caption').value.trim();
  const all = DB.get('adopterphotos');
  let rec = all.find(r => r.adopterId === adopterId);
  if (!rec) { rec = {adopterId, photos:[]}; all.push(rec); }
  rec.photos.push({data: adoptionPhotoBase64, type, caption: caption||'', ts: new Date().toLocaleString()});
  DB.set('adopterphotos', all);
  closeModal('adoption-photo-modal');
  renderAdopters();
  addActivity(`Pet photo uploaded for adopter`);
  toast('Photo saved! 🐾', 'success');
  adoptionPhotoBase64 = null;
}

function getAdopterPhotos(adopterId) {
  const all = DB.get('adopterphotos');
  const rec = all.find(r => r.adopterId === adopterId);
  return rec ? rec.photos : [];
}

function openAdopterPhotos(adopterId, adopterName) {
  const photos = getAdopterPhotos(adopterId);
  document.getElementById('photo-viewer-title').textContent = `📸 Pet Photos — ${adopterName}`;
  const content = document.getElementById('photo-viewer-content');
  if (!photos.length) {
    content.innerHTML = `<div style="text-align:center;padding:30px;color:var(--text-l)">
      <div style="font-size:2.5rem;margin-bottom:10px">🐾</div>
      <p style="font-weight:600">No pet photos yet</p>
      <p style="font-size:.82rem;margin-top:4px">Upload adoption day or weekly update photos</p>
    </div>`;
  } else {
    const adoptionDay = photos.filter(p=>p.type==='adoption_day');
    const weekUpdates = photos.filter(p=>p.type==='week_update');
    let html = '';
    if (adoptionDay.length) {
      html += `<div style="margin-bottom:16px"><div style="font-family:'Nunito',sans-serif;font-weight:800;font-size:.9rem;color:var(--sage-d);margin-bottom:10px">🤝 Adoption Day Photos (${adoptionDay.length})</div>
      <div class="photo-gallery">${adoptionDay.map((p,i)=>{
        const realIdx = photos.indexOf(p);
        return `<div class="photo-item">
          <img src="${p.data}" alt="Adoption day">
          <div class="photo-item-label">${p.caption||'Adoption Day'}<br><span style="font-weight:400;font-size:.65rem">${p.ts}</span></div>
          <button class="photo-item-del" onclick="deleteAdopterPhoto('${adopterId}',${realIdx});openAdopterPhotos('${adopterId}','${adopterName}')">✕</button>
        </div>`;
      }).join('')}</div></div>`;
    }
    if (weekUpdates.length) {
      html += `<div><div style="font-family:'Nunito',sans-serif;font-weight:800;font-size:.9rem;color:var(--sky);margin-bottom:10px">🌟 Week 1–2 Update Photos (${weekUpdates.length})</div>
      <div class="photo-gallery">${weekUpdates.map((p,i)=>{
        const realIdx = photos.indexOf(p);
        return `<div class="photo-item">
          <img src="${p.data}" alt="Week update">
          <div class="photo-item-label">${p.caption||'Weekly Update'}<br><span style="font-weight:400;font-size:.65rem">${p.ts}</span></div>
          <button class="photo-item-del" onclick="deleteAdopterPhoto('${adopterId}',${realIdx});openAdopterPhotos('${adopterId}','${adopterName}')">✕</button>
        </div>`;
      }).join('')}</div></div>`;
    }
    content.innerHTML = html;
  }
  openModal('photo-viewer-modal');
}

function deleteAdopterPhoto(adopterId, idx) {
  const all = DB.get('adopterphotos');
  const rec = all.find(r => r.adopterId === adopterId);
  if (rec) { rec.photos.splice(idx,1); DB.set('adopterphotos', all); renderAdopters(); }
}

function renderIncidents() {
  const data = DB.get('incidents');
  renderTable('incidents-tbody', data.map(i => {
    const photos = getIncidentPhotos(i.id);
    const photoBadge = `<span class="photo-badge" onclick="openIncidentPhotos('${i.id}','${i.animal}')">📸 ${photos.length} photo${photos.length!==1?'s':''}</span>`;
    return `<tr>
      <td>${i.id}</td><td>${i.animal}</td><td>${i.rescuer}</td><td>${i.location}</td><td>${i.date}</td>
      <td>${statusBadge(i.condition)}</td><td>${photoBadge}</td><td>${actionBtns('incidents',i.id,'incidents')}</td>
    </tr>`;
  }));
}
function renderLocations() {
  const data = DB.get('locations');
  renderTable('locations-tbody', data.map(l => `<tr>
    <td>${l.id}</td><td>${l.area}</td><td>${l.city}</td><td>${l.lat}</td><td>${l.lng}</td>
    <td>${actionBtns('locations',l.id,'locations')}</td>
  </tr>`));
}
function renderHealth() {
  const data = DB.get('health');
  renderTable('health-tbody', data.map(h => `<tr>
    <td>${h.id}</td><td>${h.animal}</td><td>${h.diagnosis}</td><td>${h.treatment}</td><td>${h.vet}</td>
    <td>${h.date}</td><td>${statusBadge(h.status)}</td><td>${actionBtns('health',h.id,'health')}</td>
  </tr>`));
}
function renderVaccinations() {
  const data = DB.get('vaccinations');
  renderTable('vacc-tbody', data.map(v => `<tr>
    <td>${v.id}</td><td>${v.animal}</td><td>${v.vaccine}</td><td>${v.date}</td><td>${v.next}</td>
    <td>${v.vet}</td><td>${actionBtns('vaccinations',v.id,'vaccinations')}</td>
  </tr>`));
}
function renderRescuers() {
  const data = DB.get('rescuers');
  renderTable('rescuers-tbody', data.map(r => `<tr>
    <td>${r.id}</td><td><b>${r.name}</b></td><td>${r.phone}</td><td>${r.area}</td>
    <td>${statusBadge(r.status)}</td><td>${r.rescues||0}</td><td>${actionBtns('rescuers',r.id,'rescuers')}</td>
  </tr>`));
}
function renderShelters() {
  const data = DB.get('shelters');
  renderTable('shelters-tbody', data.map(s => `<tr>
    <td>${s.id}</td><td><b>${s.name}</b></td><td>${s.city}</td><td>${s.capacity}</td>
    <td>${s.current}</td><td>${s.contact}</td><td>${actionBtns('shelters',s.id,'shelters')}</td>
  </tr>`));
}
function renderKennels() {
  const data = DB.get('kennels');
  renderTable('kennels-tbody', data.map(k => `<tr>
    <td>${k.id}</td><td>${k.num}</td><td>${k.shelter}</td><td>${k.size}</td>
    <td>${statusBadge(k.status)}</td><td>${k.animal||'—'}</td><td>${actionBtns('kennels',k.id,'kennels')}</td>
  </tr>`));
}
function renderAdopters() {
  const data = DB.get('adopters');
  renderTable('adopters-tbody', data.map(a => {
    const photos = getAdopterPhotos(a.id);
    const adoptDay = photos.filter(p=>p.type==='adoption_day').length;
    const weekUp = photos.filter(p=>p.type==='week_update').length;
    const photoBadge = `<div style="display:flex;flex-direction:column;gap:4px">
      <span class="photo-badge" onclick="openAdopterPhotos('${a.id}','${a.name}')">🤝 ${adoptDay} adoption</span>
      <span class="photo-badge" onclick="openAdopterPhotos('${a.id}','${a.name}')">🌟 ${weekUp} update${weekUp!==1?'s':''}</span>
      <span class="photo-badge" style="background:var(--sky-l);color:var(--sky)" onclick="openAdoptionPhotoUpload('${a.id}','${a.name}')">+ Add Photo</span>
    </div>`;
    return `<tr>
      <td>${a.id}</td><td><b>${a.name}</b></td><td>${a.email}</td><td>${a.phone}</td>
      <td>${a.city}</td><td>${statusBadge(a.status)}</td><td>${photoBadge}</td><td>${actionBtns('adopters',a.id,'adopters')}</td>
    </tr>`;
  }));
}
function renderAdoptions() {
  const data = DB.get('adoptions');
  renderTable('adoptions-tbody', data.map(a => `<tr>
    <td>${a.id}</td><td>${a.animal}</td><td>${a.adopter}</td><td>${a.date}</td>
    <td>${statusBadge(a.status)}</td><td>${actionBtns('adoptions',a.id,'adoptions')}</td>
  </tr>`));
}
function renderFollowups() {
  const data = DB.get('followups');
  renderTable('followups-tbody', data.map(f => `<tr>
    <td>${f.id}</td><td>${f.adoption}</td><td>${f.date}</td>
    <td>${statusBadge(f.outcome)}</td><td>${f.notes}</td><td>${actionBtns('followups',f.id,'followups')}</td>
  </tr>`));
}

// ===== REVIEWS =====
let selectedStars = 0;
function setStar(n) {
  selectedStars = n;
  document.querySelectorAll('#star-input .star-btn').forEach((btn, i) => {
    btn.style.filter = i < n ? 'none' : 'grayscale(1)';
  });
}
function submitReview() {
  if (!currentUser) { toast('Please login first', 'error'); return; }
  const text = document.getElementById('review-text').value.trim();
  if (!text) { toast('Please write a review', 'error'); return; }
  if (!selectedStars) { toast('Please select a star rating', 'error'); return; }
  const reviews = DB.get('reviews');
  const initials = currentUser.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  reviews.unshift({
    id: Date.now(), user: currentUser.name, initials,
    rating: selectedStars, text, date: new Date().toLocaleDateString(), likes: 0, likedBy: []
  });
  DB.set('reviews', reviews);
  document.getElementById('review-text').value = '';
  setStar(0);
  renderReviews();
  addActivity('New review by '+currentUser.name);
  toast('Review submitted! ⭐', 'success');
}

function toggleLike(reviewId) {
  if (!currentUser) { toast('Please login to like', 'error'); return; }
  const reviews = DB.get('reviews');
  const r = reviews.find(r => r.id == reviewId);
  if (!r) return;
  if (!r.likedBy) r.likedBy = [];
  const uid = String(currentUser.id || 'admin');
  if (r.likedBy.includes(uid)) {
    r.likedBy = r.likedBy.filter(x => x !== uid);
    r.likes = Math.max(0, r.likes - 1);
  } else {
    r.likedBy.push(uid);
    r.likes++;
  }
  DB.set('reviews', reviews);
  renderReviews();
}

function deleteReview(reviewId) {
  if (currentUser?.role !== 'admin') { toast('Only admin can delete reviews', 'error'); return; }
  if (!confirm('Delete this review?')) return;
  const reviews = DB.get('reviews').filter(r => r.id != reviewId);
  DB.set('reviews', reviews);
  renderReviews();
  toast('Review deleted', 'success');
}

function renderReviews() {
  const reviews = DB.get('reviews');
  const uid = String(currentUser?.id || 'admin');
  const avgRating = reviews.length ? (reviews.reduce((s,r) => s+r.rating, 0) / reviews.length).toFixed(1) : '—';
  document.getElementById('reviews-list').innerHTML =
    `<div style="margin-bottom:16px;font-size:.9rem;color:var(--text-l);font-weight:600">
      ⭐ ${avgRating} average rating &nbsp;·&nbsp; ${reviews.length} reviews
    </div>` +
    reviews.map(r => {
      const liked = r.likedBy && r.likedBy.includes(uid);
      const stars = '⭐'.repeat(r.rating) + '☆'.repeat(5-r.rating);
      return `<div class="review-card">
        <div class="review-header">
          <div class="review-user">
            <div class="review-avatar">${r.initials}</div>
            <div><div class="review-name">${r.user}</div><div class="review-date">${r.date}</div></div>
          </div>
          <div class="review-stars">${stars}</div>
        </div>
        <div class="review-text">${r.text}</div>
        <div class="review-actions">
          <button class="like-btn ${liked?'liked':''}" onclick="toggleLike(${r.id})">
            ${liked?'❤️':'🤍'} ${r.likes} ${r.likes===1?'Like':'Likes'}
          </button>
          ${currentUser?.role==='admin' ? `<button class="btn btn-danger btn-sm" onclick="deleteReview(${r.id})">🗑️ Delete</button>` : ''}
        </div>
      </div>`;
    }).join('');
}

// ===== STATS =====
function updateStats() {
  document.getElementById('stat-animals').textContent = DB.get('animals').length;
  document.getElementById('stat-incidents').textContent = DB.get('incidents').length;
  document.getElementById('stat-adoptions').textContent = DB.get('adoptions').length;
  const activeEmg = DB.get('emergencies').filter(e => e.status !== 'Resolved').length;
  document.getElementById('stat-emergencies').textContent = activeEmg;
  const animals = DB.get('animals');
  document.getElementById('qs-sheltered').textContent = animals.filter(a=>a.status==='In Shelter').length;
  document.getElementById('qs-adopted').textContent = animals.filter(a=>a.status==='Adopted').length;
  document.getElementById('qs-health').textContent = DB.get('health').length;
  document.getElementById('qs-vacc').textContent = DB.get('vaccinations').length;
  document.getElementById('qs-shelters').textContent = DB.get('shelters').length;
  document.getElementById('qs-followups').textContent = DB.get('followups').length;
}

function updateActivity() {
  const activity = DB.get('activity');
  document.getElementById('activity-feed').innerHTML = activity.slice(0,6).map(a =>
    `<div class="activity-item"><div class="activity-dot"></div><div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div></div>`
  ).join('');
}

function addActivity(text) {
  const activity = DB.get('activity');
  activity.unshift({text, time:'Just now', type:'user'});
  if (activity.length > 20) activity.pop();
  DB.set('activity', activity);
  updateActivity();
}

// ===== CRUD =====
async function saveAnimal() {
  const name    = v('a-name'),    age     = v('a-age');
  const species = v('a-species'), breed   = v('a-breed');
  const gender  = v('a-gender'), status  = v('a-status');
  const chip    = v('a-chip');

  if (!name) { toast('Animal name is required', 'error'); return; }

  const response = await fetch('save_animal.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({name, age, species, breed, gender, status, microchip: chip})
  });

  const result = await response.json();
  if (result.success) {
    closeModal('animal-modal'); clearModal('animal-modal');
    await loadAnimals();
    updateStats();
    addActivity(`${name} added to Animals Registry`);
    toast(`${name} added! 🐾`, 'success');
  } else {
    toast('Error: ' + result.error, 'error');
  }
}

async function loadAnimals() {
  const response = await fetch('get_animals.php');
  const animals  = await response.json();
  DB.set('animals', animals);
  renderAnimals();
}
async function loadRescuers() {
  const response = await fetch('get_rescuers.php');
  const data = await response.json();
  DB.set('rescuers', data);
  renderRescuers();
}
async function loadLostFound() {
  const response = await fetch('get_lostfound.php');
  const data = await response.json();
  DB.set('lostfound', data);
  renderLostFound();
  updateLFBadge();
}
async function loadShelters() {
  const response = await fetch('get_shelters.php');
  const data = await response.json();
  DB.set('shelters', data);
  renderShelters();
}

async function loadAdopters() {
  const response = await fetch('get_adopters.php');
  const data = await response.json();
  DB.set('adopters', data);
  renderAdopters();
}

async function loadHealthRecords() {
  const response = await fetch('get_health.php');
  const data = await response.json();
  DB.set('healthRecords', data);
  renderHealthRecords();
}

async function loadVaccinations() {
  const response = await fetch('get_vaccinations.php');
  const data = await response.json();
  DB.set('vaccinations', data);
  renderVaccinations();
}

async function loadLocations() {
  const response = await fetch('get_locations.php');
  const data = await response.json();
  DB.set('locations', data);
  renderLocations();
}

async function loadIncidents() {
  const response = await fetch('get_incidents.php');
  const data = await response.json();
  DB.set('incidents', data);
  renderIncidents();
}

async function loadKennels() {
  const response = await fetch('get_kennels.php');
  const data = await response.json();
  DB.set('kennels', data);
  renderKennels();
}

async function loadAdoptions() {
  const response = await fetch('get_adoptions.php');
  const data = await response.json();
  DB.set('adoptions', data);
  renderAdoptions();
}
async function loadLocations() {
  const response = await fetch('get_locations.php');
  const data = await response.json();
  DB.set('locations', data);
  renderLocations();
}

async function loadShelters() {
  const response = await fetch('get_shelters.php');
  const data = await response.json();
  DB.set('shelters', data);
  renderShelters();
}

async function loadAdopters() {
  const response = await fetch('get_adopters.php');
  const data = await response.json();
  DB.set('adopters', data);
  renderAdopters();
}

async function loadLocations() {
  const response = await fetch('get_locations.php');
  const data = await response.json();
  DB.set('locations', data);
  renderLocations();
}

async function loadShelters() {
  const response = await fetch('get_shelters.php');
  const data = await response.json();
  DB.set('shelters', data);
  renderShelters();
}

async function loadAdopters() {
  const response = await fetch('get_adopters.php');
  const data = await response.json();
  DB.set('adopters', data);
  renderAdopters();
}

async function loadAdoptions() {
  const response = await fetch('get_adoptions.php');
  const data = await response.json();
  DB.set('adoptions', data);
  renderAdoptions();
}

function saveIncident() {
  const animal=v('inc-animal'),rescuer=v('inc-rescuer'),location=v('inc-loc');
  const date=v('inc-date'),condition=v('inc-cond');
  if (!animal) { toast('Animal name is required', 'error'); return; }
  const incidents = DB.get('incidents');
  const id = '#INC'+String(incidents.length+1).padStart(2,'0');
  incidents.push({id,animal,rescuer,location,date,condition});
  DB.set('incidents',incidents);
  saveIncidentPhotos(id);
  closeModal('incident-modal'); clearModal('incident-modal');
  renderIncidents(); updateStats();
  addActivity(`Incident logged: ${animal} at ${location}`);
  toast('Incident saved! 🚨', 'success');
}

async function saveGeneric(key, prefix, modalId, fieldIds, fieldNames) {
  const vals = fieldIds.map(f => v(f));
  if (!vals[0]) { toast('First field is required', 'error'); return; }

  const colMap = {
    incidents:    ['animal','rescuer','location','date','cond'],
    locations:    ['area','city','lat','lng'],
    health:       ['animal','diag','treat','vet','date','status'],
    vaccinations: ['animal','vacc','date','next','vet'],
    rescuers:     ['name','phone','area','status'],
    shelters:     ['name','city','cap','curr','contact'],
    kennels:      ['num','shelter','size','status','animal'],
    adopters:     ['name','email','phone','city','status'],
    adoptions:    ['animal','adopter','date','status'],
    followups:    ['adoption','date','outcome','notes']
  };

  const cols = colMap[key] || fieldNames.map(f=>f.toLowerCase());
  const obj = {};
  cols.forEach((col, i) => { obj[col] = vals[i] || ''; });

  // Send to PHP
  const phpMap = {
    incidents:'save_incident.php', locations:'save_location.php',
    health:'save_health.php', vaccinations:'save_vaccination.php',
    rescuers:'save_rescuer.php', shelters:'save_shelter.php',
    kennels:'save_kennel.php', adopters:'save_adopter.php',
    adoptions:'save_adoption.php'
  };

  if (phpMap[key]) {
    const response = await fetch(phpMap[key], {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(obj)
    });
    const result = await response.json();
    if (!result.success) { toast('Error: ' + result.error, 'error'); return; }
  }

  // Also update localStorage for display
  const data = DB.get(key);
  const id = '#'+prefix.toUpperCase()+String(data.length+1).padStart(3,'0');
  obj.id = id;
  data.push(obj);
  DB.set(key, data);
  closeModal(modalId); clearModal(modalId);

  const renders = {incidents:renderIncidents,locations:renderLocations,
    vaccinations:renderVaccinations,rescuers:renderRescuers,
    kennels:renderKennels,adopters:renderAdopters,adoptions:renderAdoptions,
    health:renderHealth,shelters:renderShelters,followups:renderFollowUps};
  if (renders[key]) renders[key]();
  updateStats();
  addActivity(`New ${key.slice(0,-1)} recorded`);
  toast('Record saved! ✅', 'success');
}

function deleteRecord(key, id, page) {
  if (!confirm('Delete this record?')) return;
  const data = DB.get(key).filter(r => r.id !== id);
  DB.set(key, data);
  renderAll();
  toast('Record deleted.', 'success');
}

function v(id) { const el=document.getElementById(id); return el?el.value.trim():''; }
function clearModal(id) {
  document.querySelectorAll('#'+id+' input,#'+id+' textarea').forEach(el=>el.value='');
  document.querySelectorAll('#'+id+' select').forEach(el=>el.selectedIndex=0);
}

// ===== ADMIN =====
function renderAdmin() {
  const users = DB.get('users');
  document.getElementById('admin-user-tbody').innerHTML = users.map(u =>
    `<tr><td>${u.name}</td><td>${u.email}</td><td>${u.role||'user'}</td><td>${u.joined||'—'}</td>
    <td><button class="btn btn-danger btn-sm" onclick="deleteUser('${u.email}')">🗑️ Remove</button></td></tr>`
  ).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-l)">No registered users yet</td></tr>';
  const keys = ['animals','incidents','rescuers','shelters','health','vaccinations','adoptions','reviews','emergencies','lostfound'];
  document.getElementById('admin-data-stats').innerHTML = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">` +
    keys.map(k => `<div style="background:var(--warm);border-radius:12px;padding:14px;text-align:center">
      <div style="font-family:'Nunito',sans-serif;font-size:1.6rem;font-weight:900;color:var(--sage-d)">${DB.get(k).length}</div>
      <div style="font-size:.78rem;font-weight:600;color:var(--text-l);text-transform:capitalize">${k}</div>
    </div>`).join('') + '</div>';
}
function deleteUser(email) {
  if (!confirm('Remove this user?')) return;
  DB.set('users', DB.get('users').filter(u=>u.email!==email));
  renderAdmin();
  toast('User removed', 'success');
}
function clearAllData() {
  if (!confirm('Clear all data? This cannot be undone.')) return;
  ['animals','incidents','rescuers','shelters','health','vaccinations','adoptions','adopters','followups','kennels','locations','rescuephotos','adopterphotos','emergencies','notifications','lostfound'].forEach(k=>DB.set(k,[]));
  renderAll(); toast('All data cleared', 'success');
}
function resetToSeed() {
  if (!confirm('Reset all data to sample data?')) return;
  seedData(); renderAll(); toast('Data reset to samples ✅', 'success');
}

// ===== NAV =====
const pageTitles = {
  dashboard:'📊 Dashboard', animals:'🐕 Animals',
  incidents:'🚨 Incidents', rescuers:'🦺 Rescuers', locations:'📍 Locations',
  health:'🩺 Health Records', vaccinations:'💉 Vaccinations',
  shelters:'🏠 Shelters', kennels:'🔲 Kennels', adopters:'❤️ Adopters',
  adoptions:'🤝 Adoptions', followups:'📝 Follow-Ups',
  lostfound:'🔍 Lost & Found Board',
  reviews:'⭐ Reviews', workflow:'🔄 ERD & Schema', admin:'🔐 Admin Panel',
  emergency:'🆘 Emergency SOS'
};
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(btn) btn.classList.add('active');
  document.getElementById('page-title').textContent = pageTitles[id]||id;
  if (id==='admin') renderAdmin();
  if (id==='emergency') renderEmergencies();
  if (id==='lostfound') { renderLostFound(); updateLFBadge(); }
}

function openModal(id){document.getElementById(id).classList.add('open')}
function closeModal(id){document.getElementById(id).classList.remove('open')}
function openAddModal(){toast('Use the + button on each page to add records','success')}

document.querySelectorAll('.modal-overlay').forEach(m=>{
  m.addEventListener('click', e=>{if(e.target===m) m.classList.remove('open')});
});

function filterTable(tblId, q) {
  document.querySelectorAll('#'+tblId+' tbody tr').forEach(row=>{
    row.style.display = row.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}

// ===== TOAST =====
function toast(msg, type='success') {
  const t = document.createElement('div');
  t.className = 'toast '+(type||'success');
  t.textContent = msg;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(()=>t.remove(), 3500);
}

// ===== LOST & FOUND SYSTEM =====

let lfCurrentTab = 'all';
let lpPhotoData = null;
let fpPhotoData = null;

function switchLFTab(tab) {
  lfCurrentTab = tab;
  ['all','lost','found','reunited'].forEach(t => {
    document.getElementById('lf-tab-'+t).classList.toggle('active', t === tab);
  });
  renderLostFound();
}

function previewLFPhoto(event, previewId) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const preview = document.getElementById(previewId);
    preview.src = e.target.result;
    preview.style.display = 'block';
    if (previewId === 'lp-preview') lpPhotoData = e.target.result;
    else fpPhotoData = e.target.result;
  };
  reader.readAsDataURL(file);
}

function submitLostPet() {
  const name = document.getElementById('lp-name').value.trim();
  const location = document.getElementById('lp-location').value.trim();
  const owner = document.getElementById('lp-owner').value.trim();
  const contact = document.getElementById('lp-contact').value.trim();
  if (!name || !location || !owner || !contact) {
    toast('Please fill in pet name, location, your name, and contact', 'error'); return;
  }
  const posts = DB.get('lostfound');
  const id = '#LP' + String(posts.filter(p=>p.type==='lost').length + 1).padStart(3,'0');
  const post = {
    id, type: 'lost',
    petName: name,
    species: document.getElementById('lp-species').value,
    breed: document.getElementById('lp-breed').value.trim() || '—',
    dateLost: document.getElementById('lp-date').value || new Date().toLocaleDateString(),
    location,
    description: document.getElementById('lp-desc').value.trim() || '',
    ownerName: owner,
    contact,
    photo: lpPhotoData || null,
    reportedBy: currentUser ? currentUser.name : owner,
    postedAt: new Date().toLocaleString(),
    timestamp: Date.now(),
    status: 'pending', // pending → published → reunited
    matchedWith: null
  };
  posts.push(post);
  DB.set('lostfound', posts);
  // Save to MySQL
fetch('save_lostfound.php', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    petName: post.petName,
    species: post.species,
    type: 'Lost',
    description: post.description,
    location: post.location
  })
});
  lpPhotoData = null;

  addNotification({
    id: Date.now(),
    title: '💔 New Lost Pet Report — ' + name,
    body: owner + ' lost their ' + post.species + ' "' + name + '" near ' + location,
    time: 'Just now', timestamp: Date.now(), read: false, lfId: id
  });

  closeModal('lost-modal');
  clearLFModal('lost-modal');
  renderLostFound(); updateLFBadge();
  addActivity('💔 Lost pet reported: ' + name + ' (' + post.species + ')');
  toast('Report submitted! Admin will review and publish it shortly 🐾', 'success');
}

function submitFoundAnimal() {
  const location = document.getElementById('fp-location').value.trim();
  const finder = document.getElementById('fp-finder').value.trim();
  const contact = document.getElementById('fp-contact').value.trim();
  if (!location || !finder || !contact) {
    toast('Please fill in location, your name, and contact', 'error'); return;
  }
  const posts = DB.get('lostfound');
  const id = '#FP' + String(posts.filter(p=>p.type==='found').length + 1).padStart(3,'0');
  const name = document.getElementById('fp-name').value.trim() || 'Unknown';
  const post = {
    id, type: 'found',
    petName: name,
    species: document.getElementById('fp-species').value,
    breed: document.getElementById('fp-breed').value.trim() || '—',
    dateFound: document.getElementById('fp-date').value || new Date().toLocaleDateString(),
    location,
    description: document.getElementById('fp-desc').value.trim() || '',
    finderName: finder,
    contact,
    photo: fpPhotoData || null,
    reportedBy: currentUser ? currentUser.name : finder,
    postedAt: new Date().toLocaleString(),
    timestamp: Date.now(),
    status: 'pending',
    matchedWith: null
  };
  posts.push(post);
  DB.set('lostfound', posts);
  fpPhotoData = null;

  addNotification({
    id: Date.now(),
    title: '💙 Found Animal Reported — ' + post.species,
    body: finder + ' found a ' + post.species + ' near ' + location,
    time: 'Just now', timestamp: Date.now(), read: false, lfId: id
  });

  closeModal('found-modal');
  clearLFModal('found-modal');
  renderLostFound(); updateLFBadge();
  addActivity('💙 Found animal reported near ' + location);
  toast('Report submitted! Admin will review and publish it 💙', 'success');
}

function clearLFModal(modalId) {
  document.querySelectorAll('#'+modalId+' input,#'+modalId+' textarea').forEach(el => el.value = '');
  document.querySelectorAll('#'+modalId+' select').forEach(el => el.selectedIndex = 0);
  ['lp-preview','fp-preview'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.src = ''; el.style.display = 'none'; }
  });
}

function approveLFPost(id) {
  const posts = DB.get('lostfound');
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.status = 'published';
  DB.set('lostfound', posts);
  renderLostFound(); updateLFBadge();
  addActivity('✅ Lost & Found post ' + id + ' approved and published');
  toast('Post published to the board! ✅', 'success');
}

function rejectLFPost(id) {
  if (!confirm('Reject and delete this post?')) return;
  DB.set('lostfound', DB.get('lostfound').filter(p => p.id !== id));
  renderLostFound(); updateLFBadge();
  toast('Post rejected and removed.', 'success');
}

function markReunited(id) {
  const posts = DB.get('lostfound');
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.status = 'reunited';
  DB.set('lostfound', posts);
  renderLostFound();
  addActivity('🎉 Pet reunited! Post ' + id);
  toast('🎉 Wonderful! Marked as reunited!', 'success');
}

function deleteLFPost(id) {
  if (!confirm('Delete this post?')) return;
  DB.set('lostfound', DB.get('lostfound').filter(p => p.id !== id));
  renderLostFound(); updateLFBadge();
  toast('Post deleted.', 'success');
}

function shareLFPost(post) {
  const typeLabel = post.type === 'lost' ? '💔 LOST PET' : '💙 FOUND ANIMAL';
  const dateLabel = post.type === 'lost' ? 'Last seen' : 'Found on';
  const dateVal = post.type === 'lost' ? post.dateLost : post.dateFound;
  const contactLabel = post.type === 'lost' ? post.ownerName : post.finderName;
  const text = `${typeLabel} — ${post.petName} (${post.species})\n\n` +
    `📍 Location: ${post.location}\n` +
    `📅 ${dateLabel}: ${dateVal}\n` +
    `🐾 Description: ${post.description || post.breed}\n` +
    `📞 Contact: ${post.contact} (${contactLabel})\n\n` +
    `Please share and help reunite this pet! 🐾 — PawSafe Rescue Tracker`;
  const url = 'https://wa.me/?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

function copyLFPost(post) {
  const typeLabel = post.type === 'lost' ? 'LOST PET' : 'FOUND ANIMAL';
  const text = `${typeLabel}: ${post.petName} (${post.species}) | Location: ${post.location} | Contact: ${post.contact} — PawSafe`;
  navigator.clipboard.writeText(text).then(() => toast('Post text copied to clipboard! 📋', 'success'));
}

function updateLFBadge() {
  const pending = DB.get('lostfound').filter(p => p.status === 'pending').length;
  const badge = document.getElementById('lf-nav-badge');
  if (badge) { badge.textContent = pending; badge.style.display = pending > 0 ? 'inline' : 'none'; }
}

function renderLostFound() {
  const isAdmin = currentUser?.role === 'admin';
  const allPosts = DB.get('lostfound');
  const species = document.getElementById('lf-filter-species')?.value || '';
  const search = (document.getElementById('lf-search')?.value || '').toLowerCase();

  // Admin queue
  const queue = document.getElementById('lf-admin-queue');
  if (queue) queue.style.display = isAdmin ? 'block' : 'none';
  if (isAdmin) {
    const pending = allPosts.filter(p => p.status === 'pending');
    document.getElementById('lf-pending-count').textContent = pending.length;
    document.getElementById('lf-queue-list').innerHTML = pending.length
      ? pending.map(p => {
          const imgHtml = p.photo
            ? `<img class="lf-queue-img" src="${p.photo}" alt="">`
            : `<div class="lf-queue-img-ph">${p.species==='Dog'?'🐕':p.species==='Cat'?'🐈':p.species==='Bird'?'🐦':'🐾'}</div>`;
          const by = p.type==='lost' ? p.ownerName : p.finderName;
          return `<div class="lf-queue-card">
            ${imgHtml}
            <div class="lf-queue-info">
              <div class="lf-queue-name">${p.type==='lost'?'💔':'💙'} ${p.petName} — ${p.species}</div>
              <div class="lf-queue-meta">📍 ${p.location} &nbsp;|&nbsp; 👤 ${by} &nbsp;|&nbsp; 📞 ${p.contact} &nbsp;|&nbsp; 🕐 ${p.postedAt}</div>
              ${p.description ? `<div style="font-size:.8rem;color:var(--text-l);margin-bottom:8px">${p.description.slice(0,80)}${p.description.length>80?'…':''}</div>` : ''}
              <div class="lf-queue-actions">
                <button class="btn btn-primary btn-sm" onclick="approveLFPost('${p.id}')">✅ Approve & Publish</button>
                <button class="btn btn-danger btn-sm" onclick="rejectLFPost('${p.id}')">❌ Reject</button>
              </div>
            </div>
          </div>`;
        }).join('')
      : '<p style="font-size:.85rem;color:var(--text-l)">No pending posts — all clear!</p>';
  }

  // Board: show published + reunited (admin sees all)
  let visible = allPosts.filter(p => isAdmin ? true : p.status !== 'pending');
  if (lfCurrentTab === 'lost') visible = visible.filter(p => p.type === 'lost');
  else if (lfCurrentTab === 'found') visible = visible.filter(p => p.type === 'found');
  else if (lfCurrentTab === 'reunited') visible = visible.filter(p => p.status === 'reunited');
  if (species) visible = visible.filter(p => p.species === species);
  if (search) visible = visible.filter(p =>
    (p.petName+p.location+p.breed+p.description+p.ownerName+p.finderName).toLowerCase().includes(search));

  visible.sort((a,b) => b.timestamp - a.timestamp);

  const board = document.getElementById('lf-board');
  if (!visible.length) {
    board.innerHTML = `<div class="lf-empty" style="grid-column:1/-1">
      <div class="lf-empty-icon">${lfCurrentTab==='lost'?'💔':lfCurrentTab==='found'?'💙':lfCurrentTab==='reunited'?'🎉':'🔍'}</div>
      <div style="font-weight:700;font-size:.95rem;margin-bottom:4px">No posts here yet</div>
      <div style="font-size:.84rem">Be the first to post — use the buttons above!</div>
    </div>`;
    return;
  }

  board.innerHTML = visible.map(p => {
    const isLost = p.type === 'lost';
    const statusLabel = p.status === 'reunited' ? 'reunited' : p.status === 'pending' ? 'pending' : (isLost ? 'lost' : 'found');
    const statusBadgeHtml = {
      lost: '<span class="lf-type-badge lf-type-lost">💔 LOST</span>',
      found: '<span class="lf-type-badge lf-type-found">💙 FOUND</span>',
      reunited: '<span class="lf-type-badge lf-type-reunited">🎉 REUNITED</span>',
      pending: '<span class="lf-type-badge lf-type-pending">⏳ PENDING</span>'
    }[statusLabel];

    const emoji = p.species==='Dog'?'🐕':p.species==='Cat'?'🐈':p.species==='Bird'?'🐦':'🐾';
    const imgHtml = p.photo
      ? `<img class="lf-img" src="${p.photo}" alt="${p.petName}">`
      : `<div class="lf-img-ph">${emoji}</div>`;

    const dateRow = isLost
      ? `<span>📅 Lost: ${p.dateLost||'—'}</span>`
      : `<span>📅 Found: ${p.dateFound||'—'}</span>`;
    const personRow = isLost
      ? `<span>👤 Owner: ${p.ownerName}</span>`
      : `<span>👤 Found by: ${p.finderName}</span>`;

    const adminActions = isAdmin ? `
      ${p.status !== 'reunited' ? `<button class="btn btn-sm" style="background:#e8f5e8;color:#2d6e2d" onclick="markReunited('${p.id}')">🎉 Mark Reunited</button>` : ''}
      <button class="btn btn-danger btn-sm" onclick="deleteLFPost('${p.id}')">🗑️</button>` : '';

    return `<div class="lf-card ${statusLabel}${p.status==='pending'?' pending-approval':''}">
      ${imgHtml}
      <div class="lf-body">
        ${statusBadgeHtml}
        <div class="lf-pet-name">${p.petName}</div>
        <div class="lf-meta">
          <span>🐾 ${p.species}${p.breed && p.breed!=='—' ? ' · '+p.breed : ''}</span>
          <span>📍 ${p.location}</span>
          ${dateRow}
          ${personRow}
        </div>
        ${p.description ? `<div class="lf-desc">${p.description}</div>` : ''}
        <div class="lf-contact-box">📞 ${p.contact}</div>
        <div class="lf-actions">${adminActions}</div>
        ${p.status !== 'pending' ? `<div class="lf-share-btns">
          <span style="font-size:.74rem;font-weight:700;color:var(--text-l);align-self:center">Share:</span>
          <button class="share-btn whatsapp" onclick='shareLFPost(${JSON.stringify(p).replace(/'/g,"&#39;")})'>📲 WhatsApp</button>
          <button class="share-btn copy" onclick='copyLFPost(${JSON.stringify(p).replace(/'/g,"&#39;")})'>📋 Copy</button>
        </div>` : ''}
      </div>
    </div>`;
  }).join('');
}

// ===== EMERGENCY SYSTEM =====

function submitSOS() {
  const desc = v('sos-desc'), loc = v('sos-loc');
  if (!desc || !loc) { toast('Please fill in animal description and location', 'error'); return; }
  const emergencies = DB.get('emergencies');
  const id = '#SOS' + String(emergencies.length + 1).padStart(3, '0');
  const now = new Date();
  const emergency = {
    id, desc, location: loc,
    priority: document.getElementById('sos-priority').value,
    species: v('sos-species') || 'Unknown',
    contact: v('sos-contact') || '—',
    notes: v('sos-notes') || '',
    reportedBy: currentUser ? currentUser.name : 'Anonymous',
    reportedAt: now.toLocaleString(),
    timestamp: now.getTime(),
    status: 'Pending',
    assignedTo: null,
    dispatchNote: '',
    resolvedAt: null
  };
  emergencies.push(emergency);
  DB.set('emergencies', emergencies);

  // Save to MySQL
fetch('save_emergency.php', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    animal: emergency.desc,
    location: emergency.location,
    priority: emergency.priority
  })
});

  // Create admin notification
  addNotification({
    id: Date.now(),
    title: '🆘 New Emergency SOS — ' + emergency.priority,
    body: emergency.desc + ' at ' + emergency.location + ' | Reported by: ' + emergency.reportedBy,
    time: 'Just now',
    timestamp: now.getTime(),
    read: false,
    emergencyId: id
  });

  closeModal('sos-modal');
  clearSOSModal();
  renderEmergencies();
  updateStats();
  addActivity('🆘 Emergency SOS reported: ' + desc.slice(0, 40));
  updateNotifBadge();

  // Big alert toast
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.cssText = 'background:#8a2020;font-size:.95rem;padding:16px 22px;max-width:340px';
  t.innerHTML = '🆘 Emergency reported! Admin has been notified.';
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 5000);
}

function clearSOSModal() {
  ['sos-desc','sos-loc','sos-contact','sos-notes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const p = document.getElementById('sos-priority');
  if (p) p.selectedIndex = 0;
}

function addNotification(notif) {
  const notifs = DB.get('notifications');
  notifs.unshift(notif);
  if (notifs.length > 50) notifs.pop();
  DB.set('notifications', notifs);
  updateNotifBadge();
  renderNotifPanel();
}

function updateNotifBadge() {
  const notifs = DB.get('notifications');
  const unread = notifs.filter(n => !n.read).length;
  const badge = document.getElementById('notif-badge-count');
  if (badge) {
    badge.textContent = unread > 9 ? '9+' : unread;
    badge.classList.toggle('hidden', unread === 0);
  }
  // Update emergency nav badge
  const emgBadge = document.getElementById('emg-nav-badge');
  const pending = DB.get('emergencies').filter(e => e.status === 'Pending').length;
  if (emgBadge) {
    emgBadge.textContent = pending;
    emgBadge.style.display = pending > 0 ? 'inline' : 'none';
  }
}

function renderNotifPanel() {
  const notifs = DB.get('notifications');
  const list = document.getElementById('notif-list');
  if (!list) return;
  if (!notifs.length) {
    list.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-l);font-size:.85rem">No notifications yet</div>';
    return;
  }
  list.innerHTML = notifs.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" onclick="notifClick('${n.id}','${n.emergencyId||''}')">
      <div class="notif-item-title">${n.title}</div>
      <div class="notif-item-body">${n.body}</div>
      <div class="notif-item-time">${n.time}</div>
    </div>`).join('');
}

function notifClick(notifId, emergencyId) {
  // Mark as read
  const notifs = DB.get('notifications');
  const n = notifs.find(x => x.id == notifId);
  if (n) { n.read = true; DB.set('notifications', notifs); }
  updateNotifBadge();
  renderNotifPanel();
  // Navigate to emergency
  if (emergencyId) {
    toggleNotifPanel(false);
    showPage('emergency', document.getElementById('emg-nav-btn'));
  }
}

function markAllNotifRead() {
  const notifs = DB.get('notifications').map(n => ({ ...n, read: true }));
  DB.set('notifications', notifs);
  updateNotifBadge();
  renderNotifPanel();
}

function toggleNotifPanel(forceClose) {
  const panel = document.getElementById('notif-panel');
  if (forceClose === false || panel.classList.contains('open')) {
    panel.classList.remove('open');
  } else {
    panel.classList.add('open');
    renderNotifPanel();
  }
}

// Close notif panel on outside click
document.addEventListener('click', e => {
  const panel = document.getElementById('notif-panel');
  const bell = document.getElementById('notif-bell-btn');
  if (panel && bell && !panel.contains(e.target) && !bell.contains(e.target)) {
    panel.classList.remove('open');
  }
});

function renderEmergencies() {
  const filter = document.getElementById('emg-filter-status')?.value || '';
  const all = DB.get('emergencies');
  const active = all.filter(e => e.status !== 'Resolved' && (!filter || e.status === filter));
  const resolved = all.filter(e => e.status === 'Resolved');
  const isAdmin = currentUser?.role === 'admin';

  const priorityColors = { Critical: '#e03a1e', High: '#f0a030', Medium: '#d4a43a' };
  const priorityEmoji = { Critical: '🔴', High: '🟠', Medium: '🟡' };

  const cards = document.getElementById('emergency-cards');
  if (!active.length) {
    cards.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-l)">
      <div style="font-size:2.5rem;margin-bottom:8px">✅</div>
      <div style="font-weight:700">No active emergencies right now</div>
      <div style="font-size:.84rem;margin-top:4px">All clear! Use the SOS button if you spot an animal in danger.</div>
    </div>`;
  } else {
    cards.innerHTML = active.sort((a,b) => {
      const order = {Critical:0,High:1,Medium:2};
      return (order[a.priority]||3) - (order[b.priority]||3);
    }).map(e => `
      <div class="emergency-card priority-${e.priority.toLowerCase()}">
        <div class="emergency-card-header">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="emg-id">${e.id}</span>
            <span class="badge badge-red" style="background:${priorityColors[e.priority]}20;color:${priorityColors[e.priority]}">${priorityEmoji[e.priority]} ${e.priority}</span>
            ${e.status==='Dispatched'?'<span class="badge badge-blue">🚐 Dispatched</span>':'<span class="badge badge-orange">⏳ Pending</span>'}
          </div>
          <span style="font-size:.78rem;color:var(--text-l)">${e.reportedAt}</span>
        </div>
        <div class="emergency-card-body">
          <div class="emg-title">${e.species} — ${e.desc}</div>
          <div class="emg-meta">
            <span>📍 ${e.location}</span>
            <span>👤 Reported by: ${e.reportedBy}</span>
            ${e.contact !== '—' ? `<span>📞 ${e.contact}</span>` : ''}
          </div>
          ${e.notes ? `<div class="emg-desc">📝 ${e.notes}</div>` : ''}
          ${e.assignedTo ? `<div class="emg-assigned">🦺 Assigned to: ${e.assignedTo}${e.dispatchNote ? ' — "'+e.dispatchNote+'"' : ''}</div>` : ''}
          <div class="emg-actions" style="margin-top:10px">
            ${isAdmin ? `
              <button class="btn btn-primary btn-sm" onclick="openDispatch('${e.id}')">🦺 Dispatch Rescuer</button>
              <button class="btn btn-sm" style="background:#e8f5e8;color:#2d6e2d" onclick="resolveEmergency('${e.id}')">✅ Mark Resolved</button>
              <button class="btn btn-danger btn-sm" onclick="deleteRecord('emergencies','${e.id}','emergency')">🗑️</button>
            ` : `<span style="font-size:.82rem;color:var(--text-l);font-style:italic">⏳ Waiting for admin response...</span>`}
          </div>
        </div>
      </div>`).join('');
  }

  // Resolved table
  document.getElementById('emg-resolved-tbody').innerHTML = resolved.length
    ? resolved.map(e => `<tr>
        <td>${e.id}</td><td>${e.species} — ${e.desc.slice(0,30)}${e.desc.length>30?'…':''}</td>
        <td>${e.location}</td><td>${e.reportedBy}</td>
        <td><span class="badge" style="background:${priorityColors[e.priority]}20;color:${priorityColors[e.priority]}">${priorityEmoji[e.priority]} ${e.priority}</span></td>
        <td>${e.assignedTo||'—'}</td><td>${e.resolvedAt||e.reportedAt}</td>
        <td>${isAdmin?`<button class="btn btn-danger btn-sm" onclick="deleteRecord('emergencies','${e.id}','emergency')">🗑️</button>`:'—'}</td>
      </tr>`).join('')
    : '<tr><td colspan="8" style="text-align:center;color:var(--text-l)">No resolved emergencies yet</td></tr>';
}

function openDispatch(emergencyId) {
  if (currentUser?.role !== 'admin') { toast('Admin only', 'error'); return; }
  const emg = DB.get('emergencies').find(e => e.id === emergencyId);
  if (!emg) return;
  document.getElementById('dispatch-emg-id').value = emergencyId;
  document.getElementById('dispatch-emg-info').textContent =
    '🆘 ' + emg.id + ' — ' + emg.desc + ' at ' + emg.location;
  // Populate rescuer dropdown
  const rescuers = DB.get('rescuers').filter(r => r.status === 'Active');
  const sel = document.getElementById('dispatch-rescuer');
  sel.innerHTML = '<option value="">— Select a rescuer —</option>' +
    rescuers.map(r => `<option value="${r.name}">${r.name} (${r.area})</option>`).join('');
  document.getElementById('dispatch-note').value = '';
  openModal('dispatch-modal');
}

function confirmDispatch() {
  const id = document.getElementById('dispatch-emg-id').value;
  const rescuer = document.getElementById('dispatch-rescuer').value;
  const note = document.getElementById('dispatch-note').value.trim();
  if (!rescuer) { toast('Please select a rescuer', 'error'); return; }
  const emergencies = DB.get('emergencies');
  const emg = emergencies.find(e => e.id === id);
  if (!emg) return;
  emg.status = 'Dispatched';
  emg.assignedTo = rescuer;
  emg.dispatchNote = note;
  DB.set('emergencies', emergencies);

  // Notify system
  addNotification({
    id: Date.now(),
    title: '🦺 Rescuer Dispatched for ' + id,
    body: rescuer + ' has been dispatched to ' + emg.location,
    time: 'Just now',
    timestamp: Date.now(),
    read: false,
    emergencyId: id
  });

  closeModal('dispatch-modal');
  renderEmergencies();
  updateStats();
  addActivity('🦺 ' + rescuer + ' dispatched for emergency ' + id);
  toast('🦺 ' + rescuer + ' dispatched successfully!', 'success');
}

function resolveEmergency(id) {
  if (currentUser?.role !== 'admin') { toast('Admin only', 'error'); return; }
  if (!confirm('Mark this emergency as resolved?')) return;
  const emergencies = DB.get('emergencies');
  const emg = emergencies.find(e => e.id === id);
  if (!emg) return;
  emg.status = 'Resolved';
  emg.resolvedAt = new Date().toLocaleString();
  DB.set('emergencies', emergencies);
  renderEmergencies();
  updateStats();
  addActivity('✅ Emergency ' + id + ' resolved');
  toast('Emergency marked as resolved ✅', 'success');
}

// ===== INIT =====
window.addEventListener('load', () => {
  const saved = sessionStorage.getItem('pawsafe_session');
  if (saved) {
    try { loginUser(JSON.parse(saved)); } catch {}
  }
});
