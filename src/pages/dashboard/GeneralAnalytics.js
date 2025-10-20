/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-nested-ternary */
import { useEffect } from 'react'
import { Grid, Container } from '@mui/material';
import { useNavigate } from 'react-router';
import useSettings from '../../hooks/useSettings';
import { PATH_DASHBOARD } from '../../routes/paths';
import Page from '../../components/Page';
import {
  AnalyticsCurrentVisits,
  AnalyticsWebsiteVisits,
  AnalyticsWidgetSummary,
} from '../../sections/@dashboard/general/analytics';

export default function GeneralAnalytics() {

  const { themeStretch } = useSettings();
  const currentUser = JSON.parse(localStorage.getItem('currentuser'));
  const navigate = useNavigate();

  useEffect(()=>{
   if(currentUser?.role === 'company'){
    if(!currentUser?.is_subscribed){
      localStorage.clear();
      navigate('/subscription');
    }
  }
  },[])

  return (
    <Page title="Dashboard">
      <Container maxWidth={themeStretch ? false : 'xl'}>
        <Grid container spacing={3}>

            <>
              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                onClick={() => {
                  navigate(PATH_DASHBOARD.dorm.dorm);
                }}
              >
                <AnalyticsWidgetSummary
                  title="Dashbaord"
                  total={71}
                  icon={'material-symbols-light:subscriptions-rounded'}
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                onClick={() => {
                  navigate(PATH_DASHBOARD.element.element);
                }}
              >
                <AnalyticsWidgetSummary
                  title="Subscription"
                  total={131}
                  color="info"
                  icon={'octicon:organization-16'}
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                // onClick={() => {
                //   navigate(PATH_DASHBOARD.card.card);
                // }}
              >
                <AnalyticsWidgetSummary title="Profile" total={319} color="warning" icon={'bx:clinic'} />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                // onClick={() => {
                //   navigate(PATH_DASHBOARD.spell.spell);
                // }}
              >
                <AnalyticsWidgetSummary title="Users" total={984} color="error" icon={'ph:student-fill'} />
              </Grid>
            </>
          
          <Grid item xs={12} md={6} lg={8}>
            <AnalyticsWebsiteVisits />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AnalyticsCurrentVisits />
          </Grid>
        </Grid>
      </Container>
    </Page>
  );
}