import "./styles.css";
import { useState } from "react";

/* 
Challenge
Kullanıcının bir video oyununu oynatmasını ve duraklatmasını sağlayacak buton oluşturuyorsunuz. Buton, "video-game-button" şeklinde bir className almalıdır
Kullanıcı butona tıkladığında, gameRunning durumunun boolean değeri şu anda olduğu değerin tersine ayarlanmalıdır. (true ise false ya da false ise true)
Eğer gameRunning doğru ise, buton "Pause" kelimesini göstermelidir. Eğer gameRunning değeri false ise, buton "Play" kelimesini göstermelidir.
Görevi tamamladığınızda, butona tıkladığınızda çalışmamızın arka planı otomatik olarak açık mavi bir arka planla değiştirilmelidir.

             ┌─────────────┐     ------------>     ┌─────────────┐            
             │     Play    │         click         │    Pause    │
             └─────────────┘     <------------     └─────────────┘
           gameRunning = false                    gameRunning = true 
           (oyun duraklatıldı)                   (oyun oynanıyor)
*/

export default function App() {
  const [gameRunning, setGameRunning] = useState(false);

  return (
    <div>
      <button className="video-game-button" onClick={() => {setGameRunning(!gameRunning)}} >
        {gameRunning ? "Pause" : "Play"}
      </button>
    </div>
  );
}
