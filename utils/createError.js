// simple function to createa custom error

const createError = (statusCode, message)=>{
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

export default createError;