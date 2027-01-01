# เสียงพากย์กะดึก

## ฉบับที่ใช้อยู่: ElevenLabs (`eleven_v4`)
เมฆ Niran, หยี OunJai, ตะวัน Tinnapob, เก่ง Anithast, มาร์ค Bump, เทพ KhunArm, ประตู Bamboo, ผู้จัดการ Thanawat, ชายใส่สูท Mogul (voice_id อยู่ใน `eleven/*.json`)
ผู้ใช้ขอให้เมฆพูดเร็วและเสียงไม่ต่ำ จึงใช้แท็ก `[fast] [casual]`
เสียงสร้างผ่านตัวเชื่อม ElevenLabs แล้วเก็บใน `eleven/` (mp3 กับ json ที่มีบทและเวลาของแต่ละคำ) ใช้ไฟล์ชุดนี้ต่อได้เลย ไม่ต้องพากย์ซ้ำ ผู้ใช้ทำไว้ให้เพื่อนดู ไม่ใช่เชิงพาณิชย์ และไม่ใส่เครดิตในคลิป

1. `python3 eleven.py <workdir> check` ตัดเป็นบทๆ เขียน `../part1/durations.js` และ `voice.wav` (`check` ถอดเสียงเทียบกับบทด้วย ต้องมีคีย์ Gemini)
2. `../part1/make.sh out.mp4 <workdir>/voice.wav`

Part 2 ใช้เสียงชุดเดียวกัน เก็บใน `eleven2/` (เสียงประตูใช้ของ `eleven/`): เติม `PART=2` หน้าคำสั่งข้อ 1 และ `PART=../part2` หน้าข้อ 2

## ฉบับก่อน: Gemini

**เสียงที่ผู้ใช้เลือก (Gemini `gemini-3.8-flash-tts`):** เมฆ Enceladus, หยี Sulafat, ตะวัน Fenrir, เก่ง Umbriel, มาร์ค Puck, เทพ Algenib
ผู้ใช้ยังไม่ได้เลือกเสียงประตู (Leda) ผู้จัดการ (Schedar) และชายใส่สูท (Charon) ตั้งไว้แทนก่อน

**ใช้คีย์จาก** ตัวแปร `GEMINI_API_KEY` ของ environment "Animation" ห้ามพิมพ์ค่าหรือเขียนลงไฟล์
**โควตาฟรี:** 3 คำขอต่อนาที และ 10 คำขอต่อวัน `dub.py` จึงรวมหลายบทไว้ในคำขอเดียว (ทั้งเรื่อง 9 คำขอ กับชุดแก้ `mek3` อีก 1 คำขอ ดู `RETAKE`) แล้วตัดแยกด้วยตัวถอดเสียงซึ่งใช้โควตาคนละชุด

1. `python3 dub.py fetch <workdir>` ขอเสียงที่ยังไม่มีใน `takes/` (ได้แล้วไม่ขอซ้ำ) commit `takes/` ทันทีที่ได้
2. `python3 dub.py cut <workdir>` ตัดเป็นบทๆ และพิมพ์คำที่ได้ยินเทียบกับบท ตัวเลขหน้าบทต่ำกว่า 0.8 ให้เช็กก่อน (เลขที่อ่านเป็นคำอาจได้ต่ำโดยไม่ผิด)
3. `python3 dub.py build <workdir>` เขียน `../part1/durations.js` และ `voice.wav`
4. `../part1/make.sh out.mp4 <workdir>/voice.wav`

**ฉบับร่าง:** เติม `--draft` ในขั้น 1-3 เพื่อใช้ `gemini-3.8-flash-lite-tts` (โควตาแยก 9 คำขอเหมือนกัน) เอกสาร Google ไม่ได้ระบุว่ารุ่นนี้รองรับภาษาไทย ไฟล์อยู่ใน workdir ไม่ลง `takes/` และให้รัน build ในสำเนาของ `night-shift` เพราะมันเขียนทับ `part1/durations.js`

`takes/*0.flac` คือเสียงจากคลิปเทียบที่ผู้ใช้ฟังแล้วเลือก มีบทจริง 11 บท `compare.py` คือตัวทำคลิปเทียบ
