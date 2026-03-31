let currentFloor = 1;

const floorData = {
    1: { title: "GYMNASEAIMÉE LALLEMENT", desc: "مدخل القاعة والمناطق الخدمية الأساسية مع الملاعب الجانبية." },
    2: { title: "TRAINING ZONE", desc: "منطقة التدريبات المكثفة والمعدات الرياضية المتطورة." },
    3: { title: "COMPETITION COURT", desc: "الساحة الرئيسية للمنافسات والبطولات الرسمية." },
    4: { title: "SPECTATOR STANDS", desc: "منطقة الجمهور بإطلالة كاملة على الساحة الرئيسية." },
    5: { title: "SKY LOUNGE", desc: "منطقة الاستراحة العلوية مع إطلالة بانورامية على المنشأة." }
};

function switchFloor(floorID, btn) {
    if (floorID === currentFloor && !btn.id) return; 

    const layers = document.querySelectorAll('.floor-layer');
    const buttons = document.querySelectorAll('.grid-btn');
    const isGoingUp = floorID > currentFloor; 

    // تحديث الأزرار
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // تحديث النصوص
    document.getElementById('current-lvl-num').innerText = "0" + floorID;
    document.getElementById('floor-title').innerText = floorData[floorID].title;
    document.getElementById('floor-desc').innerText = floorData[floorID].desc;

    // تحديث حركة الصور
    layers.forEach((layer, index) => {
        const id = index + 1;
        layer.classList.remove('active', 'is-below', 'is-above', 'jump-in');

        if (id === floorID) {
            layer.classList.add('active');
            if (isGoingUp) {
                layer.classList.add('jump-in');
            }
        } else if (id < floorID) {
            layer.classList.add('is-below');
        } else {
            layer.classList.add('is-above');
        }
    });

    currentFloor = floorID; 
}