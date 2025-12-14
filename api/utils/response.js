export const sendSuccess = ({status, message,data, token})=>{
    return{
        status,
        message,
        data,
        token
    }
}

export const sendError = ({status, message, token})=>{
    return{
        status,
        message,
        token
    }
}