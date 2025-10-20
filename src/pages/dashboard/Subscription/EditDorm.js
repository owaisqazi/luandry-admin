/* eslint-disable no-restricted-globals */
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useLocation, useNavigate } from 'react-router-dom';
import {  useMemo } from 'react';

// form
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
import { Card, Grid, Stack, Container } from '@mui/material';
// routes
import axiosInstance from '../../../utils/axios';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { FormProvider, RHFSelect, RHFTextField } from '../../../components/hook-form';

export default function EditDom() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const location = useLocation();
  const user = location?.state;

  const NewSubSchema = Yup.object().shape({
    plan_name: Yup.string().required('plan_name is required'),
    price: Yup.string().required('price is required'),
    duration_unit: Yup.string().required('duration_unit is required'),
    duration: Yup.string().required('duration is required'),
  });

  const defaultValues = useMemo(
    () => ({
      plan_name: user?.plan_name,
      price: user?.price,
      duration_unit: user?.duration_unit,
      duration: user?.duration,
    }),
    //  eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const methods = useForm({
    resolver: yupResolver(NewSubSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const OnSubmit = async (data) => {
    console.log(data);
    try {
      const dorm = new URLSearchParams();
      dorm.append('plan_name', data?.plan_name);
      dorm.append('price', data?.price);
      dorm.append('duration_unit', data?.duration_unit);
      dorm.append('duration', data?.duration);

      await axiosInstance.put(`subscriptions/${user?.id}`, dorm)
        .then((response) => {
          if (response?.data?.status === true) {
            console.log(response?.data,'=========');
            enqueueSnackbar('Subscription Edited Successfully');
            reset();
            navigate(PATH_DASHBOARD.dorm.dorm);
          }
        });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  };

  return (
    <Container maxWidth="sm">
      <HeaderBreadcrumbs heading="Edit Subscription" links={[{ name: '', href: '' }]} />
      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
         
             <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                  <RHFTextField name="plan_name" label="Plan_name" InputLabelProps={{ shrink: true }} />
                  <RHFTextField name="price" label="Price" InputLabelProps={{ shrink: true }}/>
                  <RHFSelect name="duration_unit" label="duration unit">
                    <option value="days">Day</option>
                    <option value="weeks">Week</option>
                    <option value="months">Month</option>
                    <option value="years">Year</option>
                  </RHFSelect>
                  <RHFTextField name="duration" type="text" label="duration" InputLabelProps={{ shrink: true }}/>

                  <Grid item xs={6} md={6}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                    Edit Subscription
                    </LoadingButton>
                  </Grid>
                </Stack>
              </Card>
            </Grid> 
          </Grid>
        </FormProvider>
      </Card>
    </Container>
  );
}
