

export const PORT = process.env.PORT

export const MONGO_URI = process.env.MONGO_URI as string
export const REDIS_URI = process.env.REDIS_URI as string

export const ENCRYPTION_SECRET_KEY = process.env.ENCRYPTION_SECRET_KEY as string

//send_email
export const EMAI_USER = process.env.EMAI_USER
export const EMAI_PASS = process.env.EMAI_PASS

// google client id

export const CLIENT_ID = process.env.CLIENT_ID

// token

export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET as string
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET as string


//AWS

export const APPLICATION_NAME = process.env.APPLICATION_NAME as string
export const BUCKET_NAME = process.env.BUCKET_NAME as string
export const ACCESS_KEY_ID = process.env.ACCESS_KEY_ID as string
export const SECRET_ACCESS_KEY = process.env.SECRET_ACCESS_KEY as string
export const REGION = process.env.REGION as string