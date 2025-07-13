import React, { memo, useMemo, useEffect, useState } from 'react';
import MobileErrorBoundary from './mobile-error-boundary';

interface Neural3DProps {
  intensity?: 'subtle' | 'normal' | 'enhanced';
}

// Mobile detection hook
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isMobileDevice || isSmallScreen);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  return isMobile;
};

// Optimized Neural3D component with mobile performance fixes
const Neural3DOptimized = memo(function Neural3DOptimized({ intensity = 'normal' }: Neural3DProps) {
  const isMobile = useIsMobile();
  
  // Drastically reduce complexity on mobile devices
  const mobileIntensityClasses = {
    subtle: 'opacity-15 scale-75',
    normal: 'opacity-20 scale-80', 
    enhanced: 'opacity-25 scale-85'
  };
  
  const desktopIntensityClasses = {
    subtle: 'opacity-25 scale-85',
    normal: 'opacity-40 scale-95', 
    enhanced: 'opacity-55 scale-105'
  };
  
  const intensityClasses = isMobile ? mobileIntensityClasses : desktopIntensityClasses;

  // Memoize heavy calculations with mobile optimization
  const neuralNodes = useMemo(() => {
    // Significantly reduce node count on mobile
    const baseNodeCount = intensity === 'enhanced' ? 35 : intensity === 'normal' ? 25 : 18;
    const nodeCount = isMobile ? Math.min(baseNodeCount * 0.4, 10) : baseNodeCount;
    
    return Array.from({ length: Math.floor(nodeCount) }, (_, i) => {
      const delay = (i * 0.3) % 8; // Slower animations on mobile
      const radius = isMobile ? 100 + (i % 2) * 40 : 150 + (i % 3) * 60;
      const theta = (i * 137.5) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * (i / nodeCount));
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      const nodeType = i % 3;
      const color = nodeType === 0 ? 'cyan' : nodeType === 1 ? 'purple' : 'yellow';
      
      return { x, y, z, delay, color, key: i };
    });
  }, [isMobile, intensity]);

  const dataClusters = useMemo(() => {
    // Reduce clusters on mobile
    const baseClusterCount = intensity === 'enhanced' ? 8 : intensity === 'normal' ? 6 : 4;
    const clusterCount = isMobile ? Math.min(baseClusterCount * 0.5, 3) : baseClusterCount;
    
    return Array.from({ length: Math.floor(clusterCount) }, (_, i) => ({
      transform: `rotateY(${i * 90}deg) translateZ(${isMobile ? 200 : 300}px)`,
      delay: i * 0.8, // Slower on mobile
      key: i
    }));
  }, [isMobile, intensity]);

  // Skip complex animations on very small screens or low-end devices
  if (isMobile && window.innerWidth < 480) {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-yellow-500/5" />
      </div>
    );
  }

  return (
    <MobileErrorBoundary>
      <div className={`fixed inset-0 pointer-events-none overflow-hidden ${intensityClasses[intensity]}`}>
        <div className={`absolute inset-0 ${isMobile ? '' : 'transform-gpu will-change-transform'}`}>
        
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
    </MobileErrorBoundary>
  );
});

export default Neural3DOptimized;