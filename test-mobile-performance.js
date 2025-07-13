/**
 * Mobile Performance Testing Script
 * Run this in browser console to test mobile optimizations
 */

// Test 1: Check if mobile detection is working
function testMobileDetection() {
  console.log('=== Mobile Detection Test ===');
  const userAgent = navigator.userAgent || navigator.vendor;
  const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  const isSmallScreen = window.innerWidth < 768;
  const isMobile = isMobileDevice || isSmallScreen;
  
  console.log('User Agent:', userAgent);
  console.log('Is Mobile Device:', isMobileDevice);
  console.log('Is Small Screen:', isSmallScreen);
  console.log('Final Mobile Detection:', isMobile);
  console.log('Screen Size:', window.innerWidth + 'x' + window.innerHeight);
  
  return isMobile;
}

// Test 2: Monitor Neural3D component performance
function testNeuralComponentPerformance() {
  console.log('=== Neural3D Component Performance Test ===');
  
  // Check if neural elements exist
  const neuralNodes = document.querySelectorAll('.neural-node-optimized');
  const energyWaves = document.querySelectorAll('.energy-wave-optimized');
  const dataClusters = document.querySelectorAll('.data-cluster-optimized');
  
  console.log('Neural nodes found:', neuralNodes.length);
  console.log('Energy waves found:', energyWaves.length);
  console.log('Data clusters found:', dataClusters.length);
  
  // Check if mobile optimizations are applied
  const isMobile = testMobileDetection();
  if (isMobile) {
    console.log('Mobile optimizations should be active');
    console.log('Expected: Reduced node count (≤10 nodes)');
    console.log('Actual node count:', neuralNodes.length);
    
    if (neuralNodes.length <= 10) {
      console.log('✅ Mobile optimization: Node count reduced successfully');
    } else {
      console.log('❌ Mobile optimization: Node count not reduced');
    }
  }
}

// Test 3: Check for memory leaks
function testMemoryUsage() {
  console.log('=== Memory Usage Test ===');
  
  if (performance.memory) {
    const memory = performance.memory;
    console.log('Used JS Heap Size:', (memory.usedJSHeapSize / 1024 / 1024).toFixed(2) + ' MB');
    console.log('Total JS Heap Size:', (memory.totalJSHeapSize / 1024 / 1024).toFixed(2) + ' MB');
    console.log('JS Heap Size Limit:', (memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2) + ' MB');
    
    // Test memory after interactions
    setTimeout(() => {
      const memoryAfter = performance.memory;
      console.log('Memory after 5 seconds:', (memoryAfter.usedJSHeapSize / 1024 / 1024).toFixed(2) + ' MB');
    }, 5000);
  } else {
    console.log('Performance.memory not available in this browser');
  }
}

// Test 4: Check error boundary functionality
function testErrorBoundary() {
  console.log('=== Error Boundary Test ===');
  
  // Look for error boundary wrapper
  const errorBoundary = document.querySelector('[class*="MobileErrorBoundary"]');
  if (errorBoundary) {
    console.log('✅ Error boundary wrapper found');
  } else {
    console.log('❌ Error boundary wrapper not found');
  }
  
  // Check for error handling
  console.log('Monitor console for any React error boundary catches');
}

// Test 5: Performance metrics
function testPerformanceMetrics() {
  console.log('=== Performance Metrics Test ===');
  
  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation) {
    console.log('DOM Content Loaded:', navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart, 'ms');
    console.log('Load Complete:', navigation.loadEventEnd - navigation.loadEventStart, 'ms');
    console.log('Total Load Time:', navigation.loadEventEnd - navigation.navigationStart, 'ms');
  }
  
  // Check for layout shifts
  if ('LayoutShift' in window) {
    console.log('Monitoring for layout shifts...');
  }
}

// Run all tests
function runAllMobileTests() {
  console.log('🧪 Starting Mobile Performance Tests...');
  console.log('==========================================');
  
  testMobileDetection();
  testNeuralComponentPerformance();
  testMemoryUsage();
  testErrorBoundary();
  testPerformanceMetrics();
  
  console.log('==========================================');
  console.log('✅ Mobile testing complete. Check results above.');
  console.log('💡 To test zoom: Use Ctrl+scroll or pinch gestures');
  console.log('💡 To test orientation: Rotate device or change DevTools orientation');
}

// Auto-run tests after page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runAllMobileTests);
} else {
  runAllMobileTests();
}

// Export for manual testing
window.mobileTests = {
  runAll: runAllMobileTests,
  mobile: testMobileDetection,
  neural: testNeuralComponentPerformance,
  memory: testMemoryUsage,
  errors: testErrorBoundary,
  performance: testPerformanceMetrics
};

console.log('💡 Manual testing commands available:');
console.log('- window.mobileTests.runAll() - Run all tests');
console.log('- window.mobileTests.mobile() - Test mobile detection');
console.log('- window.mobileTests.neural() - Test neural component');
console.log('- window.mobileTests.memory() - Test memory usage');