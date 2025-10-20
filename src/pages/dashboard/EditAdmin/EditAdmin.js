import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useMemo } from 'react';

// form
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
import { Card, Grid, Stack, Container } from '@mui/material';
// routes
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';

// components
import { FormProvider, RHFTextField } from '../../../components/hook-form';
import axiosInstance from '../../../utils/axios';

function EditAdmin  () {
    const { enqueueSnackbar } = useSnackbar();
    
    const NewCompanySchema = Yup.object().shape({
      name: Yup.string().required('Name is required'),
      password: Yup.string().required('Password is required'),
      password_confirmation: Yup.string().required('password_confirmation number is required'),
    });
    const currentUser = JSON.parse(localStorage.getItem('currentuser'));
    const defaultValues = useMemo(
      () => ({
        name: currentUser?.name,
        password: '',
        password_confirmation: '',
      }),
      //  eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    
    const methods = useForm({
      resolver: yupResolver(NewCompanySchema),
      defaultValues,
    });
    
    const {
      reset,
      handleSubmit,
      formState: { isSubmitting },
    } = methods;
    
    const OnSubmit = async (data) => {
      try {
        const company=new FormData();
        company.append('name',data?.name)
        company.append('password',data?.password)
        company.append('password_confirmation',data?.password_confirmation)
        await axiosInstance.put(`profile/${currentUser?.id}`,company, {
          headers: {
            Accept: "application/json"
          }
        })
        .then((response)=>{
          console.log(response,'after create company')
          if(response?.data?.success === true){
          enqueueSnackbar('Edit Successfully');
          reset();
        }})
      } catch (error) {
        enqueueSnackbar(error?.message,{
          variant: 'error'
        });
        console.error(error);
      }
    };
    
    
  return (
    <>
    <Container maxWidth="sm">
      <HeaderBreadcrumbs heading="Edit Profile" links={[{ name: '', href: '' }]} />

      <Card>
        <FormProvider methods={methods} onSubmit={handleSubmit(OnSubmit)}>
          <Grid container spacing={1}>
            <Grid item xs={12} md={12}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                  <RHFTextField name="name" label="Name" InputLabelProps={{ shrink: true }} />
                  <RHFTextField name="password" label="Password" InputLabelProps={{ shrink: true }} />
                  <RHFTextField name="password_confirmation" label="Password Confirmation" InputLabelProps={{ shrink: true }} />
                  <Grid item xs={4} md={4}>
                    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                      Edit Profile
                    </LoadingButton>
                  </Grid>
                </Stack>
              </Card>
            </Grid>
          </Grid>
        </FormProvider>
      </Card>
    </Container>

    </>
  )
}

export default EditAdmin
