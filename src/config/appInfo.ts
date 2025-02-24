// Define the interface
interface AppInfo {
    name: string;
    version: string;
}

// Initialize the appInfo object with type annotation
const appInfo: AppInfo = {
    name: 'HapiGas',
    version: '1.0.0',
};

// Export the appInfo object as the default export
export default appInfo;
