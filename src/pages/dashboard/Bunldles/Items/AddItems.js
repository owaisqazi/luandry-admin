/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable */
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useNavigate, useParams } from 'react-router-dom';
import { useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Card, Grid, Stack, Container, Typography, Box } from '@mui/material';
import axios from '../../../../utils/axios';
import { fData } from '../../../../utils/formatNumber';
import HeaderBreadcrumbs from '../../../../components/HeaderBreadcrumbs';
import { PATH_DASHBOARD } from '../../../../routes/paths';
// components
import { FormProvider, RHFTextField, RHFDescription, RHFUploadAvatar, RHFSelect } from '../../../../components/hook-form';

export default function AddItems() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const {id} = useParams()

  const NewCompanySchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    desc: Yup.string().required('Description is required'),
    price: Yup.string().required('Price is required'),
    status: Yup.string().required('item_count is required'),
  });

  const defaultValues = useMemo(
    () => ({
      title: '',
      desc: '',
      price: '',
      status: '',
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
  const OnSubmit = async (data) => {
    try {
      const company = new FormData();
      
      company.append('bundle_id', id);
      company.append('name', data?.title);
      company.append('description', data?.desc);
      company.append('price', data?.price);
      company.append('count', data?.status);

      await axios.post(`admin/bundleitems`, company).then((response) => {
        console.log(response,"add bundle itmes")
        if (response?.data?.status) {
          enqueueSnackbar('Add Bundles Items Successfully');
          navigate(PATH_DASHBOARD.items.items(id));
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
    <Container maxWidth="sm">
      <HeaderBreadcrumbs heading="Add Bundles Items" links={[{ name: '', href: '' }]} />

      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
            <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                 
                  <RHFTextField name="title" label="Title" />
                  <RHFTextField name="price" label="Price" />
                  <div>
                    <RHFDescription
                      name="desc"
                      label="Decription"
                      onKeyPress={handlePasswordKeyPress}
                      multiline
                      rows={4}
                    />
                  </div>
                  <RHFTextField name="status" label="item count" />
                  {/* <RHFSelect name="status" label="Status">
                    <option value="open">Open</option>
                    <option value="close">Close</option>
                  </RHFSelect> */}
                  <Grid item xs={4} md={4}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                      Add Bundles Items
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
