const catchAsync = (fn) => {
    return (req, res, next) => {
        console.log(`\n🔵 [catchAsync] Executing: ${fn.name || 'anonymous'}`);
        console.log(`   Route: ${req.method} ${req.originalUrl}`);
        fn(req, res, next).catch((err) => {
            console.log(`\n🔴 [catchAsync] Caught error in: ${fn.name || 'anonymous'}`);
            console.log(`   Error type: ${err.constructor.name}`);
            console.log(`   Error message: ${err.message}`);
            console.log(`   Stack trace:\n${err.stack}`);
            next(err);
        });
    }
}
export default catchAsync;
