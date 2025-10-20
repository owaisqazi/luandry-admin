/* eslint-disable no-restricted-globals */
/* eslint-disable react/jsx-key */
/* eslint-disable react-hooks/exhaustive-deps */
import * as Yup from 'yup';
import React, { useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { useSnackbar } from 'notistack';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Card, Grid, Stack, Typography, Container, Box } from '@mui/material';
import axios from '../../../utils/axios';
import { PATH_DASHBOARD } from '../../../routes/paths';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import { fData } from '../../../utils/formatNumber';
import { FormProvider, RHFTextField, RHFUploadAvatar } from '../../../components/hook-form';

export default function EditSpell() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { id } = useParams();
  const location = useLocation();
  const data = location?.state;
  console.log(location.state, 'location');

  const NewProviderSchema = Yup.object().shape({
    fname: Yup.string().required('First Name is required'),
    lname: Yup.string().required('Last Name is required'),
    email: Yup.string().required('Email is required').email(),
    city: Yup.string().required('City is required'),
    address: Yup.string().required('address is required'),
    image: Yup.mixed().required('Customer profile image is required'),
    number: Yup.string().required('Start Time is required'),
  });

  const defaultValues = useMemo(
    () => ({
      fname: data?.fname || '',
      lname: data?.lname || '',
      email: data?.email || '',
      city: data?.city || '',
      address: data?.address || '',
      image: data?.image || '',
      number: data?.mobile_number || '',
    }),
    //  eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const methods = useForm({
    resolver: yupResolver(NewProviderSchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    console.log(data?.image, 'data');
    try {
      const provider = new URLSearchParams();
      provider.append('fname', data?.fname);
      provider.append('lname', data?.lname);
      provider.append('email', data?.email);
      provider.append('password', '12345678');
      provider.append('address', data?.address);
      provider.append('city', data?.city);
      provider.append('mobile_number', data?.number);
      if (typeof data?.image === 'object') {
        provider.append('image', data?.image);
      }

      await axios.put(`admin/users/${id}`, provider).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Customer Updated Successfully');
          reset();
          navigate(PATH_DASHBOARD.spell.spell);
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  };

  const handleDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];

      if (file) {
        setValue(
          'image',
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        );
      }
    },
    [setValue]
  );

  return (
    <Container maxWidth="xl">
      <HeaderBreadcrumbs heading="Edit Customer" links={[{ name: '', href: '' }]} />

      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Stack spacing={3}>
              <Card sx={{ py: 6, px: 2 }}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Customer Profile Image
                  </Typography>
                  <RHFUploadAvatar
                    name="image"
                    accept="image/*"
                    maxSize={3145728}
                    onDrop={handleDrop}
                    helperText={
                      <Typography
                        variant="caption"
                        sx={{
                          mt: 2,
                          mx: 'auto',
                          display: 'block',
                          textAlign: 'center',
                          color: 'text.secondary',
                        }}
                      >
                        Allowed *.jpeg, *.jpg, *.png, *.gif
                        <br /> max size of {fData(3145728)}
                      </Typography>
                    }
                  />
                </Box>
              </Card>
            </Stack>
          </Grid>
          <Grid item xs={12} md={8}>
            <Card sx={{ p: 3 }}>
              <Box
                sx={{
                  display: 'grid',
                  columnGap: 2,
                  rowGap: 3,
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <RHFTextField name="fname" label="First Name" />
                <RHFTextField name="lname" label="Last Name" />
                <RHFTextField name="email" label="Email" />
                <RHFTextField name="city" label="City" />
                <RHFTextField name="address" label="Address" />
                <RHFTextField name="number" label="Mobile Number" />
              </Box>
              <Stack alignItems="flex-end" sx={{ mt: 3 }}>
                <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                  Update Customer
                </LoadingButton>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </FormProvider>
    </Container>
  );
}
