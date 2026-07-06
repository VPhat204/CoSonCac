import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ id, name, image, price, rating, tag, material }) {
  return (
    <Link 
      to={`/costumes/${id}`} 
      className="group border border-on-background p-4 bg-surface hover:border-secondary transition-all duration-300 flex flex-col justify-between h-[380px] sm:h-[400px] md:h-[440px]"
    >
      {/* Fixed image container with aspect ratio and overflow hidden */}
      <div className="relative h-[220px] sm:h-[240px] md:h-[280px] w-full overflow-hidden border border-on-background bg-surface-container-low flex-shrink-0">
        <img 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 matte-img" 
          src={image ? (image.startsWith('http') || image.startsWith('data:') ? image : `http://localhost:5000/uploads/${image}`) : 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=300&auto=format&fit=crop'} 
          alt={name}
        />
        {tag && (
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-white text-[10px] tracking-wider uppercase px-2 py-0.5 font-bold">
              {tag}
            </span>
          </div>
        )}
      </div>

      {/* Fixed textual detail area */}
      <div className="flex flex-col justify-between flex-grow mt-4">
        <div className="h-12 flex flex-col justify-center">
          <h3 
            className="font-headline-md text-[#840f16] group-hover:text-[#735c00] transition-colors text-sm md:text-base font-bold truncate"
            title={name}
          >
            {name}
          </h3>
          <p className="text-[11px] text-on-surface-variant font-label-md mt-1 truncate">
            {material || "Chế tác thủ công dệt gấm"}
          </p>
        </div>

        {/* Separator line and price/rating */}
        <div className="flex justify-between items-center pt-3 border-t border-outline-variant/30 text-xs mt-auto">
          <span className="font-bold text-on-background">
            {price ? `${price.toLocaleString('vi-VN')}đ` : 'Liên hệ'}
          </span>
          {rating && (
            <div className="flex items-center gap-0.5">
              <span className="material-symbols-outlined text-secondary scale-75" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="font-bold text-on-background">{rating}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
