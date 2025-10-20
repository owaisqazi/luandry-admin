/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { Stack, Alert, IconButton, InputAdornment, TextField } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useSnackbar } from 'notistack';
import axiosInstance from '../../../utils/axios';
import Loader from '../../../pages/dashboard/Loader/Loader';
import Iconify from '../../../components/Iconify';
import { FormProvider, RHFTextField } from '../../../components/hook-form';
import { setSession } from '../../../utils/jwt';

export default function LoginForm({ type }) {
  console.log(type, 'in login form');
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loader, setLoader] = useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    password: Yup.string().required('Password is required'),
  });

  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async (data) => {
    setLoader(true);
    try {
      const companyData = new FormData();
      companyData.append('type', 'admin');
      companyData.append('email', data.email);
      companyData.append('password', data.password);
      axiosInstance.post('/login', companyData).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Admin Login Successfull', { variant: 'success' });
          setSession(response?.data?.data?.token);
          localStorage.setItem('currentuser', JSON.stringify(response?.data?.data));
          if (response?.data?.data?.role === 'admin') {
            setLoader(false);
            navigate('/dashboard/home');
            setLoader(false);
          }
        } else if (response?.data?.status === false) {
          enqueueSnackbar(response?.data?.message, { variant: 'error' });
          setLoader(false);
          reset();
        }
      }).catch((err) => {
        enqueueSnackbar(err?.message, { variant: 'error' });
        setLoader(false);
        reset();
      })
    } catch (err) {
      enqueueSnackbar(err?.message, { variant: 'error' });
      setLoader(false);
      reset();
    }
  };

  const handlePasswordKeyPress = (event) => {
    if (event.key === 'Enter') {
      onSubmit(methods.getValues()); // Call the onSubmit functions
    }
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <RHFTextField name="email" label="Email address" />

        <TextField
          name="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          onChange={(e) => setValue('password', e.target.value)}
          onKeyPress={handlePasswordKeyPress}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  <Iconify icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Stack>
      <LoadingButton
        fullWidth
        className="mt-3"
        size="large"
        type="submit"
        variant="contained"
        sx={{ background: 'rgba(30, 163, 254, .95)' }}
      >
        {loader ? <Loader /> : 'Login'}
      </LoadingButton>
    </FormProvider>
  );
}
