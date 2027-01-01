# กะดึก Part 2: ตรวจแขน

1920x1080, 24 fps, 4 นาที 6 วินาที สไตล์และตัวละครชุดเดียวกับ Part 1 บทอยู่ที่ `../part2-script.md`

ในโฟลเดอร์นี้มีเฉพาะของตอนนี้: `beats.js` (เส้นเวลา), `shots.js` (ช็อต และรายชื่อฉากที่กล้องสะบัดใน `WHIPS`), `durations.js` (ความยาวเสียงจริง) ที่เหลือใช้จาก `../part1/`

ทำวิดีโอ (จาก `../part1/`): `PART=../part2 ./make.sh out.mp4 <workdir>/voice.wav`
ดูภาพนิ่ง: `PART=../part2 node render.cjs stills <โฟลเดอร์> mid`
เสียงพากย์ (จาก `../voice/`): `PART=2 python3 eleven.py <workdir> check`

เริ่มตอนใหม่: คัดลอก `index.html` แล้วเขียน `beats.js` กับ `shots.js` ใหม่ เสียงใส่ใน `../voice/eleven<เลขตอน>/`
