import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const images = [
        { id: 1, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', category: 'interior', title: 'Main Dining Hall' },
        { id: 2, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', category: 'food', title: 'Signature Dish' },
        { id: 3, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800', category: 'interior', title: 'Private Dining' },
        { id: 4, src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800', category: 'food', title: 'Grilled Salmon' },
        { id: 5, src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800', category: 'chef', title: 'Kitchen Action' },
        { id: 6, src: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=800', category: 'food', title: 'Prime Ribeye' },
        { id: 7, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800', category: 'interior', title: 'Bar Area' },
        { id: 8, src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800', category: 'food', title: 'Tiramisu' },
        { id: 9, src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800', category: 'chef', title: 'Chef at Work' },
        { id: 10, src: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?w=800', category: 'food', title: 'Lobster Tail' },
        { id: 11, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', category: 'food', title: 'Tasting Menu' },
        { id: 12, src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800', category: 'drinks', title: 'Craft Cocktails' }
    ];

    const [filter, setFilter] = useState('all');
    const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

    const categories = [
        { id: 'all', name: 'All' },
        { id: 'interior', name: 'Interior' },
        { id: 'food', name: 'Food' },
        { id: 'chef', name: 'Kitchen' },
        { id: 'drinks', name: 'Drinks' }
    ];

    const navigateImage = (direction) => {
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
        let newIndex;
        if (direction === 'next') {
            newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
        } else {
            newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
        }
        setSelectedImage(filteredImages[newIndex]);
    };

    return (
        <div className="gallery-page">
            {/* Page Hero */}
            <section className="page-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1>Our <span className="text-gradient">Gallery</span></h1>
                        <p>A visual journey through the Savoria experience</p>
                        <div className="breadcrumb">
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <span>Gallery</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="gallery-section section">
                <div className="container">
                    {/* Filter Tabs */}
                    <div className="gallery-filters">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-tab ${filter === cat.id ? 'active' : ''}`}
                                onClick={() => setFilter(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <motion.div className="gallery-grid" layout>
                        <AnimatePresence>
                            {filteredImages.map((image, index) => (
                                <motion.div
                                    key={image.id}
                                    className="gallery-item"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    layout
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <img src={image.src} alt={image.title} />
                                    <div className="gallery-overlay">
                                        <span>{image.title}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
                            <X size={24} />
                        </button>
                        <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}>
                            <ChevronLeft size={32} />
                        </button>
                        <motion.div
                            className="lightbox-content"
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={selectedImage.src} alt={selectedImage.title} />
                            <p>{selectedImage.title}</p>
                        </motion.div>
                        <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}>
                            <ChevronRight size={32} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
