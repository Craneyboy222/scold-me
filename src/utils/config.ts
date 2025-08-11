/* Configuration */

export const getConfig = (): any => ({
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000/api',
  jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
  dbConnectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/mydb',
  awsBucketName: process.env.AWS_BUCKET_NAME || 'my-app-bucket',
});

export const checkRequiredEnvVars = (): void => {
  const requiredVars = ['API_BASE_URL', 'JWT_SECRET', 'DATABASE_URL', 'AWS_BUCKET_NAME'];
  requiredVars.forEach((varName) => {
    if (!process.env[varName]) {
      console.error(`Environment variable ${varName} is not set.`);
      process.exit(1);
    }
  });
};