import { BaseController } from "./Base.controller.js";
import Student from '../model/student.model.js';

class StudentController extends BaseController {
    constructor() {
        super(Student);
    }
}

export default new StudentController();