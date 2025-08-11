/* Analytics utilities */

export const trackEvent = (eventName: string, properties: any = {}): void => {
  console.log(`Tracking event: ${eventName}`, properties);
  // Here you would integrate with an analytics service like Google Analytics
};

export const logPageView = (page: string): void => {
  console.log(`Logging page view: ${page}`);
  // Here you would integrate with an analytics service like Google Analytics
};