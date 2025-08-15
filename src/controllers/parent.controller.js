import { BaseController } from './Base.controller.js';
import Parent from '../model/parent.model.js';

class ParentController extends BaseController {
    constructor() {
        super(Parent);
    }
}

export default new ParentController();