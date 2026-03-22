import React from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'
import {
  withStyles,
  Typography,
  Divider,
  LinearProgress,
} from '@material-ui/core'

const styles = theme => ({
  root: {
    margin: '15px 0 30px',
  },
  headline: {
    ...theme.typography.headline,
    padding: `${theme.spacing.unit}px 24px`,
    color: theme.palette.primary.main,
  },
  divider: {
    height: 2,
    backgroundColor: theme.palette.primary.main,
  },
  progress: {
    height: 2,
  },
  errorDivider: {
    backgroundColor: theme.palette.error.main,
  },
})

const Title = ({
  classes,
  children,
  loading = false,
  textAlign = 'left',
  errorMsg = '',
  wrapperClassName = '',
  ...props
}) => (
  <div className={`${classes.root} ${wrapperClassName}`} {...props}>
   <Grid container>
      <Grid item xs={12}>
        <Typography component="h6" className={classes.headline} align={textAlign}>
          {children}
        </Typography>
      </Grid>
    </Grid>
    {loading ? (
      <LinearProgress color="primary" className={classes.progress} />
    ) : (
      <Divider
        className={`${classes.divider}  ${errorMsg !== '' &&
          classes.errorDivider}`}
      />
    )}
  </div>
)

Title.propTypes = {
  children: PropTypes.node.isRequired,
  classes: PropTypes.object.isRequired,
  wrapperClassName: PropTypes.string,
  loading: PropTypes.bool,
  textAlign: PropTypes.string,
}

export default withStyles(styles)(Title)