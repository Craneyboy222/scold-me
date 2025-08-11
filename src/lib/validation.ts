import Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  profile_info: Joi.string().max(500)
});

export const projectSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  title: Joi.string().max(100).required(),
  description: Joi.string().max(1000),
  status: Joi.string().valid('active', 'completed', 'pending').required()
});

export function validate(schema, data) {
  const { error } = schema.validate(data);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }
}
