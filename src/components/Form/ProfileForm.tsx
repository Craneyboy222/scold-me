import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, TextArea } from '../UI';
import { useProfile } from '../../hooks/useProfile';

const profileSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  profileInfo: z.string().optional()
});

type ProfileFormInputs = z.infer<typeof profileSchema>;

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema)
  });
  const { updateProfile, loading, error } = useProfile();

  const onSubmit = async (data: ProfileFormInputs) => {
    await updateProfile(data.name, data.profileInfo);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Name
        </label>
        <Input
          id="name"
          type="text"
          {...register('name')}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby="name-error"
        />
        {errors.name && <p id="name-error" className="mt-2 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="profileInfo" className="block text-sm font-medium text-gray-700">
          Profile Information
        </label>
        <TextArea
          id="profileInfo"
          {...register('profileInfo')}
          aria-invalid={errors.profileInfo ? 'true' : 'false'}
          aria-describedby="profileInfo-error"
        />
        {errors.profileInfo && <p id="profileInfo-error" className="mt-2 text-sm text-red-600">{errors.profileInfo.message}</p>}
      </div>

      {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}

      <Button type="submit" disabled={loading} aria-busy={loading} className="w-full">
        {loading ? 'Saving...' : 'Save'}
      </Button>
    </form>
  );
};

export default ProfileForm;