import {memo} from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <>
      <br />
      <br />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-5 offset-md-3 mx-auto">
            <div className="card">
              <div className="card-body">
                <div className="ex-page-content text-center">
                  <h1 className="">404!</h1>
                  <h3 className="">Sorry, page not found</h3>
                  <br />
                  <Link
                    className="btn btn-primary mb-5 waves-effect waves-light"
                    to="/sign-in"
                  >
                    Back to Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(NotFoundPage);
