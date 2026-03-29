import dotenv from 'dotenv'

dotenv.config() 

const env = {
    port  : process.env.PORT || 5000,
    nodeEnv : process.env.NODE_ENV || 'development',
    mongoUri : process.env.MONGODB_URI ,
    clientUrl : process.env.CLIENT_URL || '*'
};

if(!env.mongoUri) {
    throw new Error('MONGODB_URI is required in environment variables');
}

export default env;

