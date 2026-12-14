'use client';

export default function TextEdit() {
  return (
    <div className="flex flex-col h-full w-full bg-white text-[#2c2c2c] font-sans">
      <div className="h-10 border-b border-[#e5e5e5] flex items-center px-4 bg-[#f6f6f6]">
        <div className="text-xs font-semibold text-gray-500">README.md</div>
      </div>
      <div className="flex-1 p-8 overflow-y-auto font-mono text-sm leading-relaxed">
        <h1 className="text-2xl font-bold mb-4 text-black">Hey there! 👋</h1>
        <p className="mb-4">
          Welcome to my portfolio! I built this to feel like a real operating system right in your browser.
        </p>
        <p className="mb-4">
          Here&apos;s a quick guide on how to get around:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-2">
          <li><strong>VS Code:</strong> This is where the magic happens. Open the <span className="bg-gray-100 px-1 rounded text-pink-600">Terminal</span> inside VS Code and type <span className="bg-gray-100 px-1 rounded text-pink-600">npm run dev</span> to start the local development server.</li>
          <li><strong>Safari:</strong> My web browser. It won&apos;t work until you start the dev server!</li>
          <li><strong>Terminal:</strong> A fully interactive command line. Try typing <span className="bg-gray-100 px-1 rounded text-pink-600">help</span> or <span className="bg-gray-100 px-1 rounded text-pink-600">neofetch</span>.</li>
          <li><strong>Projects:</strong> Double click the Projects folder to jump right into the code.</li>
        </ul>
        <p className="mt-8">
          Feel free to explore, move windows around, and see what else you can find!
          <br /><br />
          - Rajath
        </p>
      </div>
    </div>
  );
}
