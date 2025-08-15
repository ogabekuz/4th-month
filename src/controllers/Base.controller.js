import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/successRes.js";

export class BaseController {
    constructor(model) {
        this.model = model;
    }

    create = async (req, res, next) => {
        try {
            const existsEmail = await this.model.findOne({ where: { email: req.body.email } });
            if (existsEmail) {
                return res.status(409).json({
                    error: {
                        message: 'Email address already exists'
                    }
                });
            }
            const data = await this.model.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            next(error);
        }
    }

    findAll = async (_, res, next) => {
        try {
            const data = await this.model.findAll({ order: [['createdAt', 'DESC']], include: { all: true } });
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    }

    findById = async (req, res, next) => {
        try {
            const data = await this.model.findByPk(req.params?.id, { include: { all: true } });
            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    error: {
                        message: 'not found'
                    }
                })
            }
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    }

    update = async (req, res, next) => {
        try {
            const data = await this.model.update(req.body, { where: { id: req.params?.id }, returning: true });
            if (data[0] === 0) {
                return res.status(404).json({
                    statusCode: 404,
                    error: {
                        message: 'not found'
                    }
                })
            }
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    }

    delete = async (req, res, next) => {
        try {
            const data = await this.model.destroy({ where: { id: req.params?.id } });
            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: {
                        error: 'not found' || message.error
                    }
                })
            }
            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    }
}