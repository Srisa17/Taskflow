import{body,param,validationResult}from'express-validator';
export const idParam=[param('id').isMongoId().withMessage('Invalid id')];
export const projectRules=[body('name').trim().isLength({min:2,max:80}).withMessage('Project name must be 2–80 characters'),body('description').optional().isLength({max:500}),body('color').optional().matches(/^#[0-9a-fA-F]{6}$/)];
export const taskRules=[body('title').trim().isLength({min:2,max:120}).withMessage('Task title must be 2–120 characters'),body('description').optional().isLength({max:1000}),body('status').optional().isIn(['todo','in-progress','completed']),body('priority').optional().isIn(['low','medium','high']),body('dueDate').optional({nullable:true}).isISO8601(),body('project').isMongoId().withMessage('A valid project is required')];
export function validate(req,res,next){const r=validationResult(req);if(!r.isEmpty())return res.status(400).json({message:'Please check the submitted fields',errors:r.array().map(e=>e.msg)});next();}
