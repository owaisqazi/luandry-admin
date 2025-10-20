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

export default function EditElement() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const data = location?.state;
  const { enqueueSnackbar } = useSnackbar();

  const NewCompanySchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    desc: Yup.string().required('Description is required'),
    price: Yup.string().required('Price is required'),
    image: Yup.mixed().required('Image is required'),
    status: Yup.string().required('Status is required'),
  });

  const defaultValues = useMemo(
    () => ({
      title: data?.title || '',
      desc: data?.description || '',
      price: data?.press || '',
      image: data?.image || '',
      status: data?.clean_press || '',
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
      const company = new URLSearchParams();
      company.append('cat_id', Id);
      company.append('title', data?.title);
      company.append('description', data?.desc);
      company.append('press', data?.price);
      company.append('clean_press', data?.status);
      company.append('image', data?.image);

      await axios.put(`admin/services/${id}`, company).then((response) => {
        if (response?.data?.status === true) {
          reset();
          enqueueSnackbar('Edit Service Successfully');
          navigate(PATH_DASHBOARD.element.element);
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
      <HeaderBreadcrumbs heading="Edit Service" links={[{ name: '', href: '' }]} />

      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
            <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                  <Box sx={{ mb: 5 }}>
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
                  <RHFTextField name="title" label="Title" />
                  <RHFTextField name="price" label="Press" />
                  <div>
                    <RHFDescription
                      name="desc"
                      label="Decription"
                      onKeyPress={handlePasswordKeyPress}
                      multiline
                      rows={4}
                    />
                  </div>
                  <RHFTextField name="status" label="Clean Press" />

                  {/* <RHFSelect name="status" label="Status">
                    <option value="open">Open</option>
                    <option value="close">Close</option>
                  </RHFSelect> */}
                  <Grid item xs={4} md={4}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                      Edit Service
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
