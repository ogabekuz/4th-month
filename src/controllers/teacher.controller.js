import { BaseController } from "./Base.controller.js";
import Teacher from '../model/teacher.model.js';

class TeacherController extends BaseController {
    constructor() {
        super(Teacher);
    }
}

export default new TeacherController();