import React from 'react'
import { motion } from 'framer-motion'
import { BROTHERS } from '../../utils/constants'

/**
 * PolaroidTimeline — Memory polaroids for each sibling.
 * Dark luxury theme with slightly elevated dark cards.
 */
export default function PolaroidTimeline() {
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'transparent',
      position: 'relative',
      overflow: 'hidden',
      padding: '0 1rem',
    }}>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          marginBottom: 'clamp(1.5rem, 4vh, 2.5rem)',
        }}
      >
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
          fontWeight: 500,
          fontStyle: 'italic',
          color: '#E8D5B5',
          letterSpacing: '0.05em',
        }}>
          Little moments. Forever memories.
        </h2>
        <div style={{
          width: 60,
          height: 1,
          background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
          margin: '0.8rem auto 0',
        }} />
      </motion.div>

      {/* Polaroid Grid */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'clamp(1rem, 2.5vw, 1.5rem)',
        justifyContent: 'center',
        maxWidth: '900px',
      }}>
        {BROTHERS.map((bro, index) => (
          <motion.div
            key={bro.id}
            initial={{ opacity: 0, y: 30, rotate: -5 + Math.random() * 10 }}
            animate={{ opacity: 1, y: 0, rotate: -3 + index * 1.5 }}
            transition={{
              duration: 0.5,
              delay: 0.3 + index * 0.15,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            whileHover={{
              y: -8,
              rotate: 0,
              scale: 1.05,
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.4), 0 0 24px rgba(201, 168, 76, 0.08)',
            }}
            style={{
              width: 'clamp(130px, 28vw, 160px)',
              background: '#1A1A1E',
              borderRadius: '4px',
              padding: '8px 8px 24px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              cursor: 'default',
              transition: 'box-shadow 0.35s ease',
              border: '1px solid rgba(201, 168, 76, 0.08)',
            }}
          >
            {/* Photo Area */}
            <div style={{
              width: '100%',
              aspectRatio: '1',
              background: bro.memory
                ? `url(${bro.memory}) center/cover`
                : `linear-gradient(135deg, ${bro.cubeColor}20, ${bro.cubeColor}40)`,
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              {!bro.memory && (
                <span style={{
                  fontSize: 'clamp(2rem, 5vw, 2.8rem)',
                  opacity: 0.4,
                }}>
                  {bro.icon}
                </span>
              )}
            </div>

            {/* Caption */}
            <p style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
              color: '#E8D5B5',
              textAlign: 'center',
              marginTop: '8px',
              lineHeight: 1.3,
            }}>
              {bro.memoryText || bro.name}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
