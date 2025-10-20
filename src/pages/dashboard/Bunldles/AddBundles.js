/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable */
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';
import { useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Card, Grid, Stack, Container, Typography, Box } from '@mui/material';
import axios from '../../../utils/axios';
import { fData } from '../../../utils/formatNumber';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import { PATH_DASHBOARD } from '../../../routes/paths';
// components
import { FormProvider, RHFTextField, RHFDescription, RHFUploadAvatar, RHFSelect } from '../../../components/hook-form';

export default function AddBundles() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const NewCompanySchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    price: Yup.string().required('price is required'),
  });

  const defaultValues = useMemo(
    () => ({
      title: '',
      price: '',
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(NewCompanySchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;
  const Id= localStorage.getItem('cat_id')
  const OnSubmit = async (data) => {
    try {
      const company = new FormData();
      company.append('category_id', Id);
      company.append('title', data?.title);
      company.append('price', data?.price);

      await axios.post(`admin/bundles`, company).then((response) => {
        if (response?.data?.status === true) {
          reset();
          enqueueSnackbar('Add Price List Successfully');
          navigate(PATH_DASHBOARD.bundles.bundles);
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  };

  const handlePasswordKeyPress = (event) => {
    if (event.key === 'Enter') {
      OnSubmit(methods.getValues());
    }
  };

  return (
    <Container maxWidth="sm">
      <HeaderBreadcrumbs heading="Add Price List" links={[{ name: '', href: '' }]} />

      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
            <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                 
                  <RHFTextField name="title" label="Title" />
                  <RHFTextField name="price" label="Price" type={"number"} />
                
                  <Grid item xs={4} md={4}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                      Add Price List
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
