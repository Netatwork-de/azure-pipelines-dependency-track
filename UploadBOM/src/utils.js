class Utils {
    static sleepAsync(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    static getErrorMessage(err){
        if (err.response) {
            const { status, statusText, data } = err.response;
            const body = data ? (typeof data === 'string' ? data : JSON.stringify(data, null, 2)) : '';
            return `${status} - ${statusText}${body ? '\n' + body : ''}`;
        }
        
        if (err.error) {
            let errorMsg;
            try {
                errorMsg = JSON.stringify(err.error);
            }
            catch {
                errorMsg = err.error;
            }

            return `${errorMsg}`;
        } 

        return `${err}`;
    }
}
export default Utils;