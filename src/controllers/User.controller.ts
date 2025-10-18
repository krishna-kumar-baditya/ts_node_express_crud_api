import { Request, Response, NextFunction } from 'express';
import User from '../models/User.model';
import AppError from '../utils/AppError';

export class UserController {
    // Create User
    static async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const user = await User.create(req.body);
            res.status(201).json({ success: true, data: user });
        } catch (err) {
            next(new AppError((err as Error).message, 400));
        }
    }

    // Get All Users
    static async getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const users = await User.find();
            res.status(200).json({ success: true, count: users.length, data: users });
        } catch (err) {
            next(new AppError('Server Error', 500));
        }
    }

    // Get Single User
    static async getUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const user = await User.findById(req.params.id);
            if (!user) {
                return next(new AppError('User not found', 404));
            }
            res.status(200).json({ success: true, data: user });
        } catch (err) {
            next(new AppError('Server Error', 500));
        }
    }

    // Update User
    static async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const user = await User.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true
            });

            if (!user) {
                return next(new AppError('User not found', 404));
            }

            res.status(200).json({ success: true, data: user });
        } catch (err) {
            next(new AppError('Server Error', 500));
        }
    }

    // Delete User
    static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const user = await User.findByIdAndDelete(req.params.id);
            if (!user) {
                return next(new AppError('User not found', 404));
            }
            res.status(200).json({ success: true, data: {} });
        } catch (err) {
            next(new AppError('Server Error', 500));
        }
    }
}