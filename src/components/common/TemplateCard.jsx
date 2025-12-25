import React from "react"

const TemplateCard=({ template, onLiveDemo })=>{
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition">

      {/* ✅ Image Fix */}
      <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
        <img
          src={template.previewImage}
          alt={template.title}
          className="w-full h-full object-cover object-center transition-opacity duration-300"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://via.placeholder.com/600x400?text=Preview+Unavailable";
          }}
        />

        {template.popular && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 text-xs rounded-full">
            Popular
          </span>
        )}

        {template.localDemo && (
          <span className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 text-xs rounded-full">
            Local Demo
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900">{template.title}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{template.description}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-blue-600 font-semibold">${template.price}</span>
          <span className="text-xs text-gray-500">{template.deliveryTime}</span>
        </div>

        <button
          onClick={() => onLiveDemo(template.liveDemo)}
          className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          🎬 View Demo
        </button>
      </div>
    </div>
  );
}


export default TemplateCard