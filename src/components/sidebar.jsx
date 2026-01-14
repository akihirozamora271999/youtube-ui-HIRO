const videos = [
  {
    id: 1,
    title: "Yellowstone Musical 8K UHD",
    channel: "TRU ART",
    views: "891K",
    time: "4 years ago",
    thumb: "https://images.unsplash.com/photo-1547234935-80c7145ec969",
  },
  {
    id: 2,
    title: "Parque Nacional do Iguaçu",
    channel: "TV Brasil",
    views: "1.6M",
    time: "5 years ago",
    thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  },
  // ... add more as needed
];

export default function Sidebar() {
  return (
    <div className="flex flex-col gap-3">
      {/* Filters */}
      <div className="flex gap-2 mb-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {["All", "From your search", "From 4K Video", "Related"].map((tag) => (
          <span
            key={tag}
            className="bg-[#272727] px-3 py-1 rounded-lg text-sm cursor-pointer hover:bg-[#3f3f3f]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Video List */}
      {videos.map((vid) => (
        <div key={vid.id} className="flex gap-2 group cursor-pointer">
          <div className="min-w-40 h-24 rounded-lg overflow-hidden relative">
            <img
              src={vid.thumb}
              className="w-full h-full object-cover"
              alt=""
            />
            <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] px-1 rounded">
              28:47
            </span>
          </div>
          <div className="flex flex-col">
            <h4 className="text-sm font-semibold line-clamp-2 leading-tight">
              {vid.title}
            </h4>
            <p className="text-xs text-gray-400 mt-1">{vid.channel}</p>
            <p className="text-xs text-gray-400">
              {vid.views} views • {vid.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
