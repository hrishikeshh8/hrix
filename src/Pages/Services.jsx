import React, { useState, useRef, useCallback } from 'react'
import './Services.css'

// Reusable Card Component
function ServiceCard({ title, description, ariaLabel }) {
    const [isHovered, setIsHovered] = useState(false)
    const cardRef = useRef(null)

    const handleMouseMove = useCallback((e) => {
        if (!cardRef.current) return

        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        // Constrain mouse position within card bounds
        const constrainedX = Math.max(0, Math.min(rect.width, x))
        const constrainedY = Math.max(0, Math.min(rect.height, y))

        cardRef.current.style.setProperty('--mouse-x', `${constrainedX}px`)
        cardRef.current.style.setProperty('--mouse-y', `${constrainedY}px`)
    }, [])

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true)
    }, [])

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false)
        // Reset to center when mouse leaves
        cardRef.current?.style.setProperty('--mouse-x', '50%')
        cardRef.current?.style.setProperty('--mouse-y', '50%')
    }, [])

    return (
        <div
            className="card-wrapper"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            ref={cardRef}
            role="article"
            aria-label={ariaLabel}
        >
            <div className="bg-layer two" aria-hidden="true"></div>

            <div className="card" role="presentation">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    )
}

function Services() {
    return (
        <div id="Services" className="services-container">
            <ServiceCard
                title="Video Editing"
                description="We create captivating videos using fast-paced, professional video editing techniques that bring your vision to life."
                ariaLabel="Video Editing Services"
            />
            
            <ServiceCard
                title="Motion Graphics"
                description="Stunning motion graphics and animations that elevate your content and captivate your audience with dynamic visual storytelling."
                ariaLabel="Motion Graphics Services"
            />
        </div>
    )
}

export default Services
