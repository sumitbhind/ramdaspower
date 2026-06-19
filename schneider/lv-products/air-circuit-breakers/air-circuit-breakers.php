<?php include '../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Air Circuit Breakers</title>



    <?php include ROOT_PATH . '/common/links.php'; ?>





</head>

<body>
    <!-- Pre Loader -->
   
    <!--  header top start  -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <!-- Breadcrumb Wrapper -->
    <div class="breadcrumb-wrapper">
        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>Air Circuit Breakers
                        </h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>


                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="#">Air Circuit Breakers
                                        </a></li>

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- About Us area -->

    <!-- Google Map Start -->


    <div class="container my-5 py-5">
        <!-- <h1 class="mb-4">Schneider</h1> -->

        <div class="row">
            <div class="col-md-4 mb-4">
                <div class="card h-100" style="box-shadow: rgba(67, 71, 85, 0.27) 0px 0px 0.25em, rgba(90, 125, 188, 0.05) 0px 0.25em 1em;">
                    <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/masterpact-mtz-active.png'; ?>" class="card-img-top" alt="LV Products">

                    <div class="card-body d-flex flex-column justify-content-center align-items-center text-center">
                        <h5 class="card-title text-dark fw-bold mb-4 fs-1" style="font-size: 18px;">MasterPacT MTZ Active</h5>
                        <a href="masterpact-mtz-active/masterpact-mtz-active.php" class="btn btn-dark btn-lg">
                            View Products
                        </a>
                    </div>
                </div>
            </div>


            <div class="col-md-4 mb-4">
                <div class="card h-100" style="box-shadow: rgba(67, 71, 85, 0.27) 0px 0px 0.25em, rgba(90, 125, 188, 0.05) 0px 0.25em 1em;">
                    <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/easypact-nw.png'; ?>" class="card-img-top" alt="LV Products">
                    <div class="card-body d-flex flex-column justify-content-center align-items-center text-center">
                        <h5 class="card-title text-dark fw-bold mb-4 fs-1" style="font-size: 18px;">EasyPact NW</h5>
                        <a href="easypact-nw/easypact-nw.php" class="btn btn-dark btn-lg">View Products</a>
                    </div>
                </div>
            </div>





        </div>
    </div>



    <!-- CTA Wrapper Start -->


    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->


    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>


</html>