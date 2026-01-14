import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  Scissors,
  MoreHorizontal,
  CheckCircle,
} from "lucide-react";

export default function VideoPlayer() {
  return (
    <div className="text-white">
      {/* Video Container */}
      <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
        <img
          src="https://images.unsplash.com/photo-1516233758813-a38d024919c5"
          alt="Flamingos"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <h1 className="text-xl font-bold mt-4">
        Incredible Wild Animals in Dolby Vision HDR 4K 120 FPS Video – Scenic
        Wildlife
      </h1>

      {/* Channel & Actions */}
      <div className="flex flex-wrap justify-between items-center mt-3 gap-4">
        {/* Channel Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full" />

          <div>
            <div className="flex items-center gap-1">
              <h3 className="font-bold text-sm">AkihiroChannel</h3>
              <CheckCircle size={14} className="text-gray-400" />
            </div>
            <p className="text-xs text-gray-400">14B subscribers</p>
          </div>

          <button className="bg-white text-black px-4 py-2 rounded-full font-medium ml-4 text-sm hover:bg-gray-200">
            Subscribe
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex bg-[#272727] rounded-full overflow-hidden">
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-[#3f3f3f] border-r border-[#444]">
              <ThumbsUp size={18} /> 13K
            </button>
            <button className="px-4 py-2 hover:bg-[#3f3f3f]">
              <ThumbsDown size={18} />
            </button>
          </div>

          <button className="flex items-center gap-2 bg-[#272727] px-4 py-2 rounded-full hover:bg-[#3f3f3f]">
            <Share2 size={18} /> Share
          </button>

          <button className="flex items-center gap-2 bg-[#272727] px-4 py-2 rounded-full hover:bg-[#3f3f3f]">
            <Download size={18} /> Download
          </button>

          <button className="flex items-center gap-2 bg-[#272727] px-4 py-2 rounded-full hover:bg-[#3f3f3f]">
            <Scissors size={18} /> Clip
          </button>

          <button className="bg-[#272727] p-2 rounded-full hover:bg-[#3f3f3f]">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="bg-[#272727] rounded-xl p-3 mt-4 text-sm leading-relaxed">
        <p className="font-bold">7M views • 5 months ago • #4K #HDR</p>
        <p className="mt-1">
          Incredible Wild Animals in Dolby Vision HDR 4K 120 FPS Video featuring
          calm and relaxing background music...
        </p>
        <button className="font-bold mt-2">...more</button>
      </div>
    </div>
  );
}
