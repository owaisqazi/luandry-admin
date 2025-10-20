/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable arrow-body-style */
import { useState, useEffect, useMemo } from 'react';
import MaterialReactTable from 'material-react-table';
import { Delete } from '@mui/icons-material';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router';
// import AddIcon from '@mui/icons-material/Add';
// import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Button, Container, IconButton } from '@mui/material';
import { useSnackbar } from 'notistack';
// routes
import { PATH_DASHBOARD } from '../../../routes/paths';
import axiosInstance from '../../../utils/axios';
import Page from '../../../components/Page';
import Iconify from '../../../components/Iconify';
// import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';

export default function Spell() {
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 10,
      },
      {
        accessorKey: 'fname',
        header: 'First Name',
        size: 5,
      },
      {
        accessorKey: 'lname',
        header: 'Last Name',
        size: 10,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        size: 10,
      },
      {
        accessorKey: 'mobile_number',
        header: 'Mobile Number',
        size: 10,
      },
      {
        accessorKey: 'address',
        header: 'Address',
        size: 10,
      },
      {
        accessorKey: 'city',
        header: 'City',
        size: 10,
      },
      {
        accessorKey: 'image',
        header: 'Image',
        size: 2,
        Cell: ({ row }) => (
          <img
            src={row?.original?.image}
            alt="clinic"
            style={{ width: '60px', height: '60px', borderRadius: '15px' }}
          />
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 10,
        Cell: ({ row }) =>
          row?.original?.status == 1 ? (
            <Button
              fullWidth
              variant="contained"
              color="success"
              endIcon={<Iconify icon={'eva:checkmark-circle-2-fill'} />}
              onClick={() => {
                handleApproved(row?.original?.id);
              }}
            >
              Approved
            </Button>
          ) : (
            <Button
              fullWidth
              variant="contained"
              color="error"
              endIcon={<Iconify icon={'eva:close-circle-fill'} />}
              onClick={() => {
                handleApproved(row?.original?.id);
              }}
            >
              DisApproved
            </Button>
          ),
      },
    ],
    []
  );

  const [tableData, setTableData] = useState([]);

  // async function AllUsers() {
  //   const data = await axiosInstance.get('admin/users');
  //   setTableData(data?.data?.data);
  // }

  // useEffect(() => {
  //   AllUsers();
  // }, []);

  async function handleDelete(rowdata) {
    try {
      await axiosInstance.delete(`admin/users/${rowdata}`).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Customer Deleted Successfully');
          // AllUsers();
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  }

  async function handleApproved(id) {
    const formData = new FormData();
    try {
      const response = await axiosInstance.put(`admin/users/${id}/active_deactive`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      if (response?.data?.status === true) {
        enqueueSnackbar(response?.data?.response);
        // AllUsers();
      }
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
    }
  }
  

  return (
    <>
      <Page title="All User">
        <Container maxWidth="lg">
          <MaterialReactTable
            columns={columns}
            data={tableData}
            enableRowActions
            renderRowActions={({ row }) => (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'nowrap',
                  gap: '5px',
                  justifyContent: 'flex-center',
                }}
              >
                <IconButton
                  color="primary"
                  sx={{
                    border: '1px solid',
                    borderColor: 'primary.main',
                  }}
                  onClick={() => {
                    navigate(PATH_DASHBOARD.spell.editspell(row.original.id), { state: row.original });
                  }}
                >
                  <EditIcon />
                </IconButton>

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
                  <Delete />
                </IconButton>
              </Box>
            )}
            positionActionsColumn="last"
          />
        </Container>
      </Page>
    </>
  );
}
