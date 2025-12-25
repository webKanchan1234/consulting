import React from "react"
import { motion } from "framer-motion";
import TemplateCard from "./TemplateCard"


const TemplateGalleryModal=({ isOpen, onClose, templates, categoryName }) =>{
  if (!isOpen) return null;

  return (
    <motion.div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-6xl w-full p-6"
      >
        <h2 className="text-2xl font-bold mb-6">{categoryName} Templates</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map(t => (
            <TemplateCard key={t.id} template={t} onLiveDemo={(d)=>window.open(d,"_blank")} />
          ))}
        </div>

        <button className="mt-6 w-full bg-gray-200 py-2 rounded" onClick={onClose}>
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}


export default TemplateGalleryModal