import React, { memo, useMemo } from 'react';

interface Neural3DProps {
  intensity?: 'subtle' | 'normal' | 'enhanced';
}

// Optimized Neural3D component with significantly reduced render load
const Neural3DOptimized = memo(function Neural3DOptimized({ intensity = 'normal' }: Neural3DProps) {
  const intensityClasses = {
    subtle: 'opacity-25 scale-85',
    normal: 'opacity-40 scale-95', 
    enhanced: 'opacity-55 scale-105'
  };

  // Memoize heavy calculations
  const neuralNodes = useMemo(() => {
    // Enhanced from 20 to 30 nodes for better visual appeal
    const nodeCount = intensity === 'enhanced' ? 35 : intensity === 'normal' ? 25 : 18;
    return Array.from({ length: nodeCount }, (_, i) => {
      const delay = (i * 0.2) % 6;
      const radius = 150 + (i % 3) * 60;
      const theta = (i * 137.5) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * (i / nodeCount));
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      const nodeType = i % 3;
      const color = nodeType === 0 ? 'cyan' : nodeType === 1 ? 'purple' : 'yellow';
      
      return { x, y, z, delay, color, key: i };
    });
  }, []);

  const dataClusters = useMemo(() => {
    // Enhanced clusters based on intensity
    const clusterCount = intensity === 'enhanced' ? 8 : intensity === 'normal' ? 6 : 4;
    return Array.from({ length: clusterCount }, (_, i) => ({
      transform: `rotateY(${i * 60}deg) translateZ(300px)`,
      delay: i * 0.5,
      key: i
    }));
  }, []);

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${intensityClasses[intensity]}`}>
      <div className="absolute inset-0 transform-gpu will-change-transform">
        
        {/* Optimized Neural Sphere - Reduced nodes */}
        <div className="neural-sphere-optimized">
          {neuralNodes.map(({ x, y, z, delay, color, key }) => (
            <div
              key={key}
              className={`neural-node-optimized neural-node-${color}-optimized`}
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z}px)`,
                animationDelay: `${delay}s`,
              }}
            />
          ))}
        </div>

        {/* Simplified Central Core */}
        <div className="core-optimized">
          <div className="core-center-optimized" />
          {/* Enhanced energy waves based on intensity */}
          {Array.from({ length: intensity === 'enhanced' ? 5 : intensity === 'normal' ? 4 : 3 }, (_, i) => (
            <div
              key={i}
              className="energy-wave-optimized"
              style={{
                animationDelay: `${i * 0.8}s`,
                transform: `rotateY(${i * 120}deg)`,
              }}
            />
          ))}
        </div>

        {/* Reduced Data Clusters */}
        <div className="data-clusters-optimized">
          {dataClusters.map(({ transform, delay, key }) => (
            <div
              key={key}
              className="data-cluster-optimized"
              style={{
                transform,
                animationDelay: `${delay}s`,
              }}
            >
              <div className="cluster-core-optimized" />
            </div>
          ))}
        </div>

        {/* Single floating element instead of multiple */}
        <div className="holo-elements-optimized">
          <div className="holo-hexagon-optimized" />
        </div>
      </div>
    </div>
  );
});

export default Neural3DOptimized;