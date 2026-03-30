const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // mySql duplicate entry error //
    if(err.code === "ER_DUP_ENTRY") {
        message: "Duplicate Entry(already exists)";
        statusCode = 400;
    }

    // forgien key constrant error //
    if(err.code === "ER_NO_REFERENCED_ROW_2") {
        message: "Invailed reference (forgien key failed)";
        statusCode = 400;

    }

    // cannot delete/update due to forgien key //
    if(err.code === "ER_ROW_IS_REFERENCED_2") {
        message: "cannot delete update/delete data is linked with other record";
        statusCode = 400;

    }

    // invalid data / sql error //
   if(err.code === "ER_BAD_FIELD_ERROR")  {
   message: "invailed field in query";
   statusCode = 400;

   }

   // JWT error //
   if(err.name === "JsonWebToken_Error"){
   message: "invalid token";
   statusCode = 400;

   }

   if(err.name === tokenExpiredError) {
    message: "token expired";
    statusCode = 400;

   }
   // custom business logic error //
   if(err.message === "Not_Enough_Seats_Error") {
    message: "not enough seats";
    statusCode = 400;

   }

   if(err.code === "ECONNREFUSED") {
    message: "database connection failed";
    statusCode = 500;
    
   }

   // default response //
   res.status(statusCode).json({success: false, statusCode: statusCode, message: message, stack: process.env.NODE.ENV === "development" ? err.stack: undefined,});

};

module.exports = errorHandler;