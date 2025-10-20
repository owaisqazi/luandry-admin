
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable */
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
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

export default function EditBundles() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const NewCompanySchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    price: Yup.string().required('price is required'),
  });
  const { state } = useLocation()
  console.log(state,'state--->');
  const defaultValues = useMemo(
    () => ({
      title: state?.title || '',
      price: state?.price || '',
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
  const { id } = useParams()
  const cat_id= localStorage.getItem('cat_id')
  const OnSubmit = async (data) => {
    try {
      const company = new FormData();
      company.append('category_id', cat_id);
      company.append('price', data?.price);
      company.append('title', data?.title);

      await axios.post(`admin/update/bundle/${id}`, company).then((response) => {
        if (response?.data?.status === true) {
          reset();
          enqueueSnackbar('Edit Bundles Successfully');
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
      <HeaderBreadcrumbs heading="Edit Price List" links={[{ name: '', href: '' }]} />

      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
            <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>

                  <RHFTextField name="title" label="Title" />
                  <RHFTextField name="price" label="Price" />

                  <Grid item xs={4} md={4}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                      Edit Price List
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
