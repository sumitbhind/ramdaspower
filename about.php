<?php include 'config.php'; ?>

<?php

$page = basename($_SERVER['PHP_SELF'], ".php");

// Define banner images for each page
$banner_images = [
    'about'     => 'images/image-banner/about.png',

];

// Use default banner if page is not listed
$banner_image = isset($banner_images[$page]) ? $banner_images[$page] : 'images/image-banner/default-banner.png';

?>

<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>About Us | Ramdas Power Innovations</title>
    <meta name="description" content="Discover Ramdas Power Innovations (RPI), a trusted supplier and distributor of Schneider Electric Low Voltage Switchgears based in Indore, Madhya Pradesh.">
    <meta name="keywords" content="Ramdas Power Innovations, RPI, About Ramdas Power, Schneider Electric distributor Indore, electrical solutions Madhya Pradesh">

    <style>
        .about-text {
            text-align: justify;
            color: #3c3c3c;
        }
    </style>

    <?php include ROOT_PATH . '/common/links.php'; ?>



</head>

<body>
    <!-- Pre Loader -->

    <!--  header top start  -->

    <?php include  ROOT_PATH . '/common/header.php'; ?>




    <!-- Breadcrumb Wrapper -->
    <div class="breadcrumb-wrapper" style="background-image: url('<?php echo BASE_URL . $banner_image; ?>');">

        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>About <span>Us</span></h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">About Us</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
<?php
// Fetch dynamic CMS data for "about" section
$about_cms = fetchFromAPI('/cms/about');
$about_data = (isset($about_cms['status']) && $about_cms['status'] === 'success' && isset($about_cms['data'])) ? $about_cms['data'] : [];

// Content fields with fallback to original hardcoded values
$heroTitle = !empty($about_data['heroTitle']) ? $about_data['heroTitle'] : 'About Us';
$heroSubtitle = !empty($about_data['heroSubtitle']) ? $about_data['heroSubtitle'] : '';
$intro = !empty($about_data['intro']) ? $about_data['intro'] : 'Ramdas Power Innovations (RPI) is a trusted and professionally managed electrical solution provider based in Indore, Madhya Pradesh. As an Authorized Distributor of Schneider Electric Low Voltage Switchgears, we specialize in delivering high-quality, reliable, and energy-efﬁcient electrical distribution products that meet global standards of safety and performance.';
$description = !empty($about_data['description']) ? $about_data['description'] : 'With an unwavering commitment to excellence, strong industry experience, and a customer-ﬁrst approach, RPI has become a preferred supplier for industries, commercial establishments, and infrastructure projects across the region.';
$vision = !empty($about_data['vision']) ? $about_data['vision'] : 'To be the region’s most reliable and preferred electrical solution provider by offering world-class Schneider Electric switchgear backed by service excellence.';
$mission = !empty($about_data['mission']) ? $about_data['mission'] : "To supply genuine, certiﬁed, and energy-efﬁcient LV switchgear solutions\nTo ensure timely delivery, transparent dealings, and competitive pricing\nTo support customers with technical guidance and dependable after-sales service";
$image = !empty($about_data['image']) ? $about_data['image'] : '';
$stats = !empty($about_data['stats']) && is_array($about_data['stats']) ? $about_data['stats'] : [];
?>

    <!-- About Us area -->
    <section id="about-us" class="inner-page-wrapper about-wrapper">
        <div class="container">
            <div class="row">
                <div class="<?php echo !empty($image) ? 'col-lg-8 col-xl-9' : 'col-lg-12 col-xl-12'; ?> about-text">
                    <h3 class="about-text"><?php echo htmlspecialchars($heroTitle); ?></h3>
                    <?php if (!empty($heroSubtitle)): ?>
                        <h5 style="color: #f26b31; font-weight: 600; margin-top: -10px; margin-bottom: 20px;"><?php echo htmlspecialchars($heroSubtitle); ?></h5>
                    <?php endif; ?>
                    
                    <p class="about-text" style="font-weight: 600; font-size: 1.1em;"><?php echo nl2br(htmlspecialchars($intro)); ?></p>
                    <p class="about-text"><?php echo nl2br(htmlspecialchars($description)); ?></p>

                    <h3 class="about-text" style="margin-top: 30px;">Our <span>Vision</span></h3>
                    <p class="about-text"><?php echo nl2br(htmlspecialchars($vision)); ?></p>

                    <h3 class="about-text" style="margin-top: 30px;">Our <span>Mission</span></h3>
                    <?php 
                    $mission_lines = explode("\n", $mission);
                    foreach ($mission_lines as $line) {
                        $trimmed = trim($line);
                        if (!empty($trimmed)) {
                            echo '<p class="about-text">' . htmlspecialchars($trimmed) . '</p>';
                        }
                    }
                    ?>
                </div>

                <?php if (!empty($image)): ?>
                    <div class="col-lg-4 col-xl-3 about-image d-none d-lg-block text-center"> 
                        <img src="<?php echo htmlspecialchars($image); ?>" alt="About Us" style="border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); max-width: 100%; height: auto; object-fit: cover; width: 100%;"> 
                    </div>
                <?php endif; ?>
            </div>

            <?php if (!empty($stats)): ?>
                <div class="row text-center mt-5 pt-4 border-top">
                    <?php foreach ($stats as $stat): ?>
                        <div class="col-md-3 col-6 mb-4">
                            <div class="stat-card p-3" style="background: #fdfdfd; border: 1px solid #eee; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.02);">
                                <h2 class="fw-bold" style="color: #f26b31; font-size: 2.2rem; margin-bottom: 5px; font-weight: 700;"><?php echo htmlspecialchars($stat['value']); ?></h2>
                                <p class="text-uppercase text-muted" style="font-size: 0.8rem; letter-spacing: 1px; font-weight: 600; margin: 0;"><?php echo htmlspecialchars($stat['label']); ?></p>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </section>



    <!-- CTA Wrapper Start -->

    <section class="enquiry-section mt-5">
        <div class="container">
            <div class="enquiry-content">
                <h2>Looking for Industrial Solutions?</h2>
                <p>Get genuine, precise information and the right products for your application.</p>

                <div class="enquiry-row">
                    <div class="enquiry-item">
                        <i class="fa fa-phone"></i>
                        <a href="tel:+91 9522952256">+91 9522952256
                        </a>
                    </div>

                    <div class="enquiry-item">
                        <i class="fa fa-envelope"></i>
                        <a href="mailto:info@ramdaspower.com">info@ramdaspower.com</a>
                    </div>

                    <a href="contact.php" class="enquiry-btn">Enquire Now</a>
                </div>

            </div>
        </div>
    </section>






    <!-- CTA Wrapper End -->
<?php
// Fetch active brands from API
$brands_api = fetchFromAPI('/brands');
$active_brands = (isset($brands_api['status']) && $brands_api['status'] === 'success' && isset($brands_api['data'])) ? $brands_api['data'] : [];
?>

    <!-- Clients Wrapper Start -->
    <?php if (!empty($active_brands)): ?>
    <div class="clinets-wrapper py-5" style="background: #fdfdfd; border-top: 1px solid #eee;">
        <div class="container">
            <h4 class="text-center font-weight-bold mb-4" style="color: #f26b31; font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;">BRANDS WE DISTRIBUTE</h4>
            <div class="owl-carousel partners owl-theme">
                <?php foreach ($active_brands as $brand): ?>
                    <?php if (!empty($brand['logo'])): ?>
                        <div class="item" style="display: flex; align-items: center; justify-content: center; height: 100px; background: white; border: 1px solid #eee; border-radius: 8px; padding: 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.02); margin: 5px;">
                            <?php if (!empty($brand['website'])): ?>
                                <a href="<?php echo htmlspecialchars($brand['website']); ?>" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%;">
                            <?php endif; ?>
                            
                            <img src="<?php echo htmlspecialchars($brand['logo']); ?>" alt="<?php echo htmlspecialchars($brand['name']); ?>" style="max-height: 70px; width: auto; object-fit: contain; max-width: 100%; margin: 0 auto; filter: grayscale(100%); transition: filter 0.3s;" onmouseover="this.style.filter='grayscale(0%)'" onmouseout="this.style.filter='grayscale(100%)'">
                            
                            <?php if (!empty($brand['website'])): ?>
                                </a>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
    <?php endif; ?>
    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->



    <?php include  ROOT_PATH . '/common/scripts.php'; ?>


</body>


</html>