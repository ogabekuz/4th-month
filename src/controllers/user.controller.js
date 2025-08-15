import { BaseController } from "./Base.controller.js";
import User from '../model/user.model.js';

class UserController extends BaseController {
    constructor() {
        super(User);
    }
}

export default new UserController();