// import React, { useState } from 'react';
// import { X, TrendingUp } from 'lucide-react';


// const templates = [
//     {
//     id: 1,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/1.png',
//     isTrending: true,
//     prompt: 'Ultra-realistic 8K cinematic portrait of a handsome man with sharp features, short dark hair, light stubble, and piercing blue eyes. He is wearing a tailored black tuxedo with satin lapels, a crisp white shirt, and a black tie, finished with a subtle black pocket square. He is slightly smirking, facing the camera, with one side of his face lit by strong directional spotlight, while the rest fades into a rich dark shadow. Background is pure black, creating high contrast and editorial mood. Captured using a Leica SL2 + APO 90mm f/2 lens, ISO 100. Moody, luxury portrait inspired by Tom Ford, Hugo Boss, and James Bond.',
//   },
//   {
//     id: 2,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/2.png',
//     isTrending: true,
//     prompt: 'Hyper-realistic 8K editorial lifestyle portrait of a charismatic man with light skin, short dark wavy hair, subtle stubble, and blue eyes. He is seated on a rustic wooden chair reversed, arms draped over the backrest, wearing a simple black fitted t-shirt, black pants, and a leather-strap analog watch. His hand rests against his cheek with a contemplative expression. The background is a softly lit white brick studio wall, and natural daylight spills in gently, highlighting facial contours and skin texture. Captured with a Canon RF 85mm f/1.2 lens, ISO 100. Clean, editorial tone with natural softness and grounded elegance.',
//   },
//   {
//     id: 3,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/3.png',
//     isTrending: true,
//     prompt: 'Black-and-white ultra-realistic studio portrait of a male model sitting casually on a wooden chair. He is wearing a dark V-neck T-shirt and denim jeans, with one arm resting on his leg and the other gently folded. The expression is calm and introspective, lighting is soft and dramatic with deep shadows and highlights, minimalist backdrop, vintage editorial style, captured with a 50mm lens, monochrome tone.',
//   },
//   {
//     id: 4,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/4.png',
//     isTrending: true,
//     prompt: 'Ultra-realistic portrait of a businessman in a navy blue suit with a white shirt, resting his chin on his hand to display an elegant luxury wristwatch. He has sharp features and light skin, with a serious, intense expression, looking sideways into the camera. The background is a smooth, soft blue gradient. Editorial lighting with subtle shadows, clean and sophisticated fashion shoot style, 85mm lens, f/2.0 aperture, high contrast and professional polish.',
//   },
//   {
//     id: 5,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/5.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic full-body portrait of a stylish young male model standing confidently in a minimal studio with a gradient grey background. He is wearing a white t-shirt, black leather jacket, black jeans, and white sneakers. His pose is relaxed, with hands on hips and legs crossed casually. Lighting is dramatic with a soft spotlight from above, casting shadows for depth. Fashion editorial style, cinematic tone, 50mm lens, f/2.8 aperture, studio-grade sharpness and texture.',
//   },
//   {
//     id: 6,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/6.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic mid-shot portrait of a confident young Black male model standing against a plain grey wall. He is wearing a light blue fitted t-shirt with his arms crossed, looking directly at the camera with a neutral expression. Lighting is soft and even, creating subtle shadows for depth. Minimal studio setup, modern editorial style, smooth skin texture, crisp details. Shot with a 50mm lens, f/2.2 aperture, shallow depth of field, matte finish.',
//   },
//   {
//     id: 7,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/7.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic close-up portrait of a young Caucasian male smiling joyfully, tilting slightly to the left. He is wearing a crisp white shirt and silver bracelet, with one hand casually touching the back of his neck. Light stubble, expressive eyes, perfect teeth, and smooth skin. Set against a soft pastel blue background, giving a fresh, cheerful vibe. Shot with a 105mm lens, f/3.5, shallow depth of field, studio lighting for clean tones and professional clarity, bright and high-key editorial style.',
//   },
//   {
//     id: 8,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/8.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic full-body portrait of a young, handsome East Asian male model posing confidently with hands in pockets. He is wearing a relaxed-fit brown designer suit with wide lapels and loose tailoring, over a plain white t-shirt. Minimalist silver brooch pinned on the blazer. Hair is styled wet and swept back, with a clean jawline and natural skin. Neutral grey or off-white studio background, soft light fall-off, subtle shadows. Shot with an 85mm lens, f/4, high-fashion editorial lighting for modern magazine aesthetic.',
//   },
//   {
//     id: 9,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/9.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic full-body black-and-white photo of a muscular, handsome Western male model posing confidently in a studio. He is wearing a fitted black turtleneck sweater tucked into tailored black formal trousers. Black leather oxford shoes. His posture is strong, with one hand adjusting his sleeve. Neutral expression with intense eyes, styled wavy hair. Clean white-to-grey studio background, dramatic shadows and soft lighting. High contrast, professional editorial style. Captured with an 85mm lens, f/4.0, low ISO, fashion magazine aesthetics.',
//   },
//   {
//     id: 10,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/10.png',
//     isTrending: false,
//     prompt: 'A handsome young man seated confidently on a stool in a professional studio with a dark neutral background. He is wearing a sharp, dark navy blue checkered tuxedo with a satin lapel, white dress shirt, black waistcoat, and a black bow tie. His hair is perfectly styled in a voluminous side-swept look, and he has a well-groomed beard. His posture is poised yet relaxed, with hands resting naturally, exuding charm and sophistication. Ultra-realistic, high-fashion editorial style, 85mm lens, cinematic studio lighting, luxury menswear vibe.',
//   },
//   {
//     id: 11,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/11.png',
//     isTrending: false,
//     prompt: 'A rugged man walking confidently toward the camera in a scenic mountain landscape, holding a motorcycle helmet in one hand. He is dressed in a black leather biker jacket, black pants, and sunglasses, exuding a cool, adventurous aura. A vintage cafe racer-style motorcycle is parked beside him on the edge of a serene lake, with snow-capped mountains and misty hills in the background. The lighting is natural daylight, crisp and bright, enhancing the cinematic atmosphere of freedom and open road spirit. Ultra-realistic, 85mm lens, biker lifestyle editorial style, adventure road trip theme.',
//   },
//   {
//     id: 12,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/12.png',
//     isTrending: false,
//     prompt: 'A confident, fashionable man leaning casually against a small white private airplane on an airstrip. He is dressed in a beige shirt and trousers, a black leather aviator jacket, brown belt, and brown leather shoes. He wears aviator sunglasses and has neatly groomed facial hair and hair. The backdrop features a clear blue sky and an open airfield with distant trees. The scene evokes a luxury pilot lifestyle, with bright natural lighting and cinematic tones. Ultra-realistic, 85mm lens, aviation editorial style, upscale adventurer aesthetic.',
//   },
//   {
//     id: 13,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/13.png',
//     isTrending: false,
//     prompt: 'A stylish man reclining in the middle of a vast sandy desert under a deep blue sky. He is wearing a textured cream-colored knit sweater, fitted blue jeans, and rugged black leather boots. His pose is relaxed yet strong, with one arm propping him up and the other resting casually on his side. The harsh sunlight casts long dramatic shadows, adding depth and contrast to the sand patterns. Ultra-realistic, cinematic lighting, 85mm lens, editorial desert fashion shoot, moody and minimalist atmosphere.',
//   },
//   {
//     id: 14,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/14.png',
//     isTrending: false,
//     prompt: 'A determined young male soccer player crouching on an outdoor football turf field, gripping a textured soccer ball close to the camera in a powerful low-angle shot. He is wearing a red Adidas jersey with white accents, a captain’s armband, and black shorts. His facial expression is focused and confident, looking slightly upward. The background features a dramatic overcast sky with storm clouds, stadium seating, and a leafless tree. The lighting is cinematic with strong shadows, emphasizing his athletic physique and the texture of the ball. Ultra-realistic, sports editorial style, dynamic perspective, wide-angle lens, intensity and strength in expression.',
//   },
//   {
//     id: 15,
//     gender: 'Male',
//     imageUrl: '../../../_next/templates/quickshots/male/15.png',
//     isTrending: false,
//     prompt: 'A handsome young man with tousled light brown hair standing closely beside a majestic black horse in a lush, green countryside setting. He is gently holding the horse’s bridle and looking at it affectionately. The man is wearing a stylish olive green leather jacket with zippers and matching trousers, giving off a rugged and refined aesthetic. The horse has a clean bridle and a white mark on its forehead. The background features blurred-out trees and a rustic brick stable. Natural daylight, soft focus on background, ultra-realistic 8K cinematic quality, editorial fashion style photo.',
//   },
//   {
//     id: 16,
//     gender: 'Female',
//     imageUrl: '../../../_next/templates/quickshots/female/1.png',
//     isTrending: false,
//     prompt: 'A high-contrast black-and-white portrait of a playful woman wearing oversized candy-sprinkle-covered round glasses and lips decorated with colorful candy sprinkles. Only the candy elements and nails are vividly colored (selective color effect), giving a bold and surreal pop-art aesthetic. Shot in ultra-realistic detail with a close-up focus.',
//   },
//   {
//     id: 17,
//     gender: 'Female',
//     imageUrl: '../../../_next/templates/quickshots/female/2.png',
//     isTrending: false,
//     prompt: 'Ultra-realistic 8K cinematic fashion runway shot of an elegant model walking down the ramp wearing a fitted black dress with pearl and crystal embellishments, sheer mesh neckline, faux fur shoulder wrap, and round sunglasses. Her hair is in a sleek bun, pearl drop earrings, bold red lipstick, confident expression. She holds a black handbag and walks under dramatic spotlights in front of a blurred audience. Shot on Canon RF 85mm f/1.2 lens, shallow depth of field, fashion week aesthetic, high-gloss editorial style.',
//   },
//   {
//     id: 18,
//     gender: 'Female',
//     imageUrl: '../../../_next/templates/quickshots/female/3.png',
//     isTrending: false,
//     prompt: 'Hyper-realistic 8K studio portrait of a glamorous woman with olive skin and voluminous curly black hair styled to one side. She wears a bold red sleeveless dress, red lipstick, and large silver hoop earrings. Facing the camera directly, she makes the iconic “shhh” gesture with her index finger raised gently to her lips while gazing intensely into the lens. Background is a smooth matte deep red studio wall. Cinematic beauty lighting from the side adds contour and glow. Captured with a Canon RF 85mm f/1.2 lens, ISO 100, ultra-detailed skin texture and fashion editorial finish.',
//   },
//   {
//     id: 19,
//     gender: 'Female',
//     imageUrl: '../../../_next/templates/quickshots/female/4.png',
//     isTrending: false,
//     prompt: '8K ultra-realistic cinematic video of a cheerful young woman in a vibrant retro outfit — turquoise and purple bomber jacket, yellow crop top, and jeans — standing in a neon-lit studio. She lifts her white sunglasses playfully with both hands, revealing a bright smile as she looks directly at the camera. Black headphones rest around her neck. Neon pink tube lights glow in the background, casting a futuristic, club-like ambiance. Shot with a 50mm f/1.2 lens at 24fps, with soft lens flares and smooth camera dolly-in movement for an upbeat, music-video style aesthetic.',
//   },
//   {
//     id: 20,
//     gender: 'Female',
//     imageUrl: '../../../_next/templates/quickshots/female/5.png',
//     isTrending: false,
//     prompt:"A beautiful woman sitting gracefully on fallen autumn leaves in a forest, wearing a strapless dark blue satin dress. She is barefoot, with her long legs extended and one arm resting on her shin. Her long brunette hair cascades over one shoulder as she looks down with a soft, contemplative expression. The background is filled with warm autumn tones—red, orange, and golden leaves—creating a dreamy and romantic mood. Golden hour lighting, ultra-realistic, 85mm lens, soft bokeh, cinematic depth, fashion editorial style."
//   },
  
  
// ];

// const ReelsTemplates = ({ onTemplateSelect, onClose }) => {
//   const [activeGender, setActiveGender] = useState('Male');

//   // This will cause an error until you add the 'templates' array back.
//   const filteredTemplates = templates.filter(
//     (template) => template.gender === activeGender
//   );

//   return (
//     <div className="flex w-full font-sans">
//       <main className="w-full">
//         {/* Main container with flex-col layout and max-height for scrolling */}
//         <div className="bg-[#292A2D] rounded-sm shadow-lg p-6 sm:p-8 flex flex-col max-h-[90vh]">
          
//           {/* MODIFICATION: Header is now relative to position the centered tabs */}
//           <header className="relative flex justify-between items-center mb-8 flex-shrink-0">
//             {/* Left Side: Title */}
//             <div>
//               <h3 className="text-2xl lg:text-3xl font-bold text-[#E90074]">Reels Templates</h3>
//               <p className="text-gray-400 mt-1 text-sm">
//                 Choose from our premium collection
//               </p>
//             </div>

//             {/* MODIFICATION: Tabs are absolutely positioned to guarantee center alignment */}
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-5">
//               <div className="inline-flex bg-zinc-800 rounded-sm p-1">
//                 <button
//                   onClick={() => setActiveGender('Male')}
//                   className={`px-6 py-2 text-sm font-semibold rounded-sm transition-colors ${
//                     activeGender === 'Male'
//                       ? 'bg-primary text-white'
//                       : 'text-gray-300 hover:bg-zinc-700'
//                   }`}
//                 >
//                   Male
//                 </button>
//                 <button
//                   onClick={() => setActiveGender('Female')}
//                   className={`px-6 py-2 text-sm font-semibold rounded-sm transition-colors ${
//                     activeGender === 'Female'
//                       ? 'bg-primary text-white'
//                       : 'text-gray-300 hover:bg-zinc-700'
//                   }`}
//                 >
//                   Female
//                 </button>
//               </div>
//             </div>

//             {/* Right Side: Close Button */}
//             <button
//               onClick={onClose}
//               className="text-white bg-primary rounded-full hover:bg-pink-700 p-1 rounded-sm transition-colors"
//               aria-label="Close modal"
//             >
//               <X size={20} />
//             </button>
//           </header>

//           {/* This div makes the grid content scrollable */}
//           <div className="overflow-y-auto">
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//               {filteredTemplates.map((template) => (
//                 <div
//                   key={template.id}
//                   onClick={() => onTemplateSelect && onTemplateSelect(template.prompt)}
//                   className="group relative cursor-pointer overflow-hidden rounded-sm aspect-w-1 aspect-h-1"
//                 >
//                   <img
//                     src={template.imageUrl}
//                     alt={`Template ${template.id}`}
//                     className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

//                   {/* Badges */}
//                   {template.isTrending && (
//                     <div className="absolute top-2.5 left-2.5 bg-black/50 text-white text-[10px] font-bold px-2 py-1 rounded-sm flex items-center gap-1">
//                       <TrendingUp size={12} />
//                       <span>TRENDING</span>
//                     </div>
//                   )}
                  
//                   {/* The text overlay on hover has been removed. */}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ReelsTemplates;


import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';

// Sample data for Reels templates with images
const templates = [
  {
    id: 1,
    gender: 'Male',
    imageUrl: '../../../_next/templates/quickshots/male/1.png', // Replace with your actual image path
    isTrending: true,
    prompt: 'Create a hyper-lapse video of a man assembling a complex piece of furniture, with tools flying into his hands and parts coming together magically. Upbeat, fast-paced electronic music.',
  },
  {
    id: 2,
    gender: 'Female',
    imageUrl: '../../../_next/templates/quickshots/female/1.png', // Replace with your actual image path
    isTrending: false,
    prompt: 'A cinematic slow-motion reel of a woman baking a cake, focusing on clouds of flour, dripping chocolate, and the final decorative touches. Warm, cozy lighting and a gentle acoustic soundtrack.',
  },
];

const ReelsTemplates = ({ onTemplateSelect, onClose }) => {
  const [activeGender, setActiveGender] = useState('Male');

  const filteredTemplates = templates.filter(
    (template) => template.gender === activeGender
  );

  return (
    <div className="flex w-full font-sans">
      <main className="w-full">
        <div className="bg-[#292A2D] rounded-sm shadow-lg p-6 sm:p-8 flex flex-col max-h-[90vh]">
          <header className="relative flex justify-between items-center mb-8 flex-shrink-0">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#E90074]">Reels Templates</h3>
              <p className="text-gray-400 mt-1 text-sm">
                Choose a concept for your video
              </p>
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-5">
              <div className="inline-flex bg-zinc-800 rounded-sm p-1">
                <button
                  onClick={() => setActiveGender('Male')}
                  className={`px-6 py-2 text-sm font-semibold rounded-sm transition-colors ${
                    activeGender === 'Male'
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:bg-zinc-700'
                  }`}
                >
                  Male
                </button>
                <button
                  onClick={() => setActiveGender('Female')}
                  className={`px-6 py-2 text-sm font-semibold rounded-sm transition-colors ${
                    activeGender === 'Female'
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:bg-zinc-700'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-white"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </header>

          <div className="overflow-y-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => onTemplateSelect && onTemplateSelect(template.prompt)}
                  className="group relative cursor-pointer overflow-hidden rounded-sm aspect-w-1 aspect-h-1"
                >
                  <img
                    src={template.imageUrl}
                    alt={`Template for ${template.prompt.substring(0, 20)}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  {template.isTrending && (
                    <div className="absolute top-2.5 left-2.5 bg-black/50 text-white text-[10px] font-bold px-2 py-1 rounded-sm flex items-center gap-1">
                      <TrendingUp size={12} />
                      <span>TRENDING</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReelsTemplates;