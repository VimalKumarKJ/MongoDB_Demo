import express, { urlencoded } from 'express';
import NotesRouter from './routes/notes.routes.js';
import { AppError } from './error/AppError.js';

const app = express();

app.use(express.json());
app.use(urlencoded({extended:true}));

app.use("/notes", NotesRouter);

app.use((req, res, next) => {
    next(new AppError(`Route not found: ${req.originalUrl}`, 404));
});

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message
    })
})

export default app;
