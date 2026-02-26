import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import MyRecipe from "../../components/recipes/MyRecipes.jsx";
import FavouriteRecipe from "../../components/recipes/FavouriteRecipes.jsx"

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs({owner}) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: 1100, margin: "auto" }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} textColor='secondary' indicatorColor='secondary' aria-label="basic tabs example" >
          <Tab label="My Recipe" {...a11yProps(0)} sx={{color:"white"}}/>
          {owner?<Tab label="Favourite Recipe" {...a11yProps(1)} sx={{color:"white"}} />:null}
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <MyRecipe />
      </CustomTabPanel>
      {owner?<CustomTabPanel value={value} index={1}>
        <FavouriteRecipe />
      </CustomTabPanel>:null}
      
    </Box>
  );
}