import fs from 'fs';
import https from 'https';

const url = 'https://image.pollinations.ai/prompt/A%20high%20quality%20studio%20photograph%20of%20a%20Toyota%20Camry?width=300&height=300&nologo=true';
const dest = 'public/images/test_toyota_camry.png';

https.get(url, (res) => {
  if (res.statusCode === 200) {
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download complete');
    });
  } else {
    console.error('Download failed', res.statusCode);
  }
}).on('error', (err) => {
  console.error('Error', err);
});
