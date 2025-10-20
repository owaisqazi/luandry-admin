/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable eqeqeq */
/* eslint-disable arrow-body-style */
/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo } from 'react';
import MaterialReactTable from 'material-react-table';
import { Delete as DeleteIcon, RemoveRedEyeOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
// @mui
import { Box, Button, Container, IconButton } from '@mui/material';
// redux
import { useSnackbar } from 'notistack';
// routes
import { PATH_DASHBOARD } from '../../../routes/paths';
// components
import Page from '../../../components/Page';
import Iconify from '../../../components/Iconify';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import axiosInstance from '../../../utils/axios';

// ----------------------------------------------------------------------

export default function Dorm() {
  const { enqueueSnackbar } = useSnackbar();

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 5,
      },
      {
        accessorKey: 'name',
        header: 'Title',
        size: 10,
      },
      {
        accessorKey: 'phone_number',
        header: 'Number',
        size: 10,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        size: 10,
      },
      {
        accessorKey: 'bundle',
        header: 'Bundle Name',
        size: 10,
        Cell: ({ row }) =>
          // (console.log(row,"row"))
         <p>{row?.original?.bundle?.title}</p>
      },
   
    ],
    []
  );

  const navigate = useNavigate();
  const [tableData, setTableData] = useState([]);

  async function AllUsers() {
    const data = await axiosInstance.get('admin/orders');
    console.log(data?.data, 'data?.data');
    setTableData(data?.data?.data);
  }

  useEffect(() => {
    AllUsers();
  }, []);

  async function handleDelete(rowdata) {
    try {
      await axiosInstance.delete(`admin/orders/${rowdata}`).then((response) => {
        if (response?.data?.success === true) {
          enqueueSnackbar('Booking Deleted Sucessfully');
          AllUsers();
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  }

  return (
    <Page title="Queries">
      <Container maxWidth="lg">
        <HeaderBreadcrumbs
          heading="Queries"
          links={[{ name: '', href: '' }]}
          // action={
          //   <Button
          //     variant="contained"
          //     startIcon={<Iconify icon="eva:plus-fill" />}
          //     component={RouterLink}
          //     to={PATH_DASHBOARD.dorm.adddorm}
          //   >
          //     New Booking
          //   </Button>
          // }
        />

        <MaterialReactTable
          columns={columns}
          data={tableData}
          enableRowActions
          renderRowActions={({ row }) => (
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'nowrap',
                gap: '10px',
                justifyContent: 'flex-center',
              }}
            >
              {/* <IconButton
                color="primary"
                sx={{
                  border: '1px solid',
                  borderColor: 'primary.main',
                }}
                onClick={() => {
                  navigate(PATH_DASHBOARD.dorm.editdorm(row.original.id), { state: row.original });
                }}
              >
                <EditIcon />
              </IconButton> */}
               {/* <IconButton
                color="error"
                sx={{
                  border: '1px solid',
                  borderColor: 'error.main',
                }}
                onClick={() => {
                  navigate(PATH_DASHBOARD.element.viewelement(row.original.id) , { state: row.original });
                }}
              >
                <RemoveRedEyeOutlined />
              </IconButton> */}
              <IconButton
                color="error"
                sx={{
                  border: '1px solid',
                  borderColor: 'error.main',
                }}
                onClick={() => {
                  handleDelete(row.original.id);
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
          positionActionsColumn="last"
        />
      </Container>
    </Page>
  );
}
