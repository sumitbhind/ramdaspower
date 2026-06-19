<?php include 'config.php'; ?>

<!DOCTYPE html>
<html lang="en">


<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Ramdas Power Innovations | Authorized Schneider Electric Switchgear Distributor, Indore</title>
  <meta name="description" content="Ramdas Power Innovations (RPI) is the authorized distributor of Schneider Electric Low Voltage Switchgears in Indore, Madhya Pradesh. Offering reliable, safe, and energy-efficient electrical solutions for industries.">
  <meta name="keywords" content="Schneider Electric Switchgear, Low Voltage Switchgear, Ramdas Power Innovations, RPI Indore, Electrical distributor Madhya Pradesh, Air Circuit Breaker, MCCB, Contactors">


  <?php include ROOT_PATH . '/common/links.php'; ?>




</head>

<body>
  <!-- Pre Loader -->

  <!--  header top start  -->
  <?php include  ROOT_PATH . '/common/header.php'; ?>



<?php
// Fetch dynamic banners for "hero" position
$banners_api = fetchFromAPI('/banners?position=hero');
$hero_slides = (isset($banners_api['status']) && $banners_api['status'] === 'success' && isset($banners_api['data'])) ? $banners_api['data'] : [];

// Fallback to defaults if empty
if (empty($hero_slides)) {
    $hero_slides = [
        [
            'image' => 'images/banner/banner_1.png',
            'title' => 'SMART POWER. SMARTER FUTURE.',
            'subtitle' => 'Schneider Electric Authorized Distributor',
            'bgColor' => '#f26b31',
            'link' => '',
            'buttonText' => ''
        ],
        [
            'image' => 'images/banner/banner_25.png',
            'title' => '',
            'subtitle' => '',
            'bgColor' => '#f26b31',
            'link' => '',
            'buttonText' => ''
        ]
    ];
}
?>

  <!-- Banner Wrapper Start -->
  <!--main slider-->
  <section class="main-slider">
    <div class="main-slider-carousel owl-carousel owl-theme">
      <?php foreach ($hero_slides as $slide): ?>
        <?php 
          $img_url = !empty($slide['image']) ? $slide['image'] : '';
          $bg_color = !empty($slide['bgColor']) ? $slide['bgColor'] : '#f26b31';
          $title = !empty($slide['title']) ? $slide['title'] : '';
          $subtitle = !empty($slide['subtitle']) ? $slide['subtitle'] : '';
          $link = !empty($slide['link']) ? $slide['link'] : '';
          $btn_text = !empty($slide['buttonText']) ? $slide['buttonText'] : '';
          
          $title_parts = !empty($title) ? array_filter(array_map('trim', explode('.', $title))) : [];
        ?>
        <div class="slide" style="<?php echo !empty($img_url) ? "background-image:url('" . htmlspecialchars($img_url) . "');" : "background-color: " . htmlspecialchars($bg_color) . ";"; ?>">
          <div class="container">
            <div class="content" style="position: absolute; left: 5%; top: 20%; z-index: 20; text-align: left;">
              <?php if (!empty($title_parts)): ?>
                <div class="slogan-container" style="display: flex; flex-direction: column; gap: 15px;">
                  <?php foreach ($title_parts as $part): ?>
                    <div style="display: inline-block; background: #3DAE4C; color: white; padding: 10px 20px; border-radius: 5px; box-shadow: 0 4px 10px rgba(0,0,0,0.15); transform: skewX(-6deg); align-self: flex-start;">
                      <h2 style="font-size: 2.5rem; font-weight: 900; letter-spacing: 1px; text-transform: uppercase; font-style: italic; transform: skewX(6deg); margin: 0; color: white; line-height: 1;">
                        <?php echo htmlspecialchars($part); ?>.
                      </h2>
                    </div>
                  <?php endforeach; ?>
                  
                  <?php if (!empty($subtitle)): ?>
                    <div style="background: rgba(0,0,0,0.4); backdrop-filter: blur(5px); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 6px 12px; border-radius: 4px; display: inline-block; align-self: flex-start; font-weight: 600; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">
                      <?php echo htmlspecialchars($subtitle); ?>
                    </div>
                  <?php endif; ?>
                  
                  <?php if (!empty($btn_text) && !empty($link)): ?>
                    <a href="<?php echo htmlspecialchars($link); ?>" class="theme-button-one bttn color-one" style="align-self: flex-start; margin-top: 10px;">
                      <span><?php echo htmlspecialchars($btn_text); ?></span>
                    </a>
                  <?php endif; ?>
                </div>
              <?php endif; ?>
            </div>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </section>
  <!-- main slider end -->
  <!-- Features Section Start -->
  <!-- <div class="features-wrapper">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-4 no-padding">
          <div class="single-feature-service">
            <div class="services-icon"><i class="bi bi-bulb"></i></div>
            <div class="service-content">
              <h3>Electrical Services</h3>
              <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </div>
        </div>
        <div class="col-sm-4 no-padding">
          <div class="single-feature-service two">
            <div class="services-icon"><i class="bi bi-worker-cap"></i></div>
            <div class="service-content">
              <h3>Electrical Repair</h3>
              <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </div>
        </div>
        <div class="col-sm-4 no-padding">
          <div class="single-feature-service three">
            <div class="services-icon"><i class="bi bi-spark"></i></div>
            <div class="service-content">
              <h3>Electrical Security</h3>
              <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div> -->
  <!-- Features Section End -->
  <!-- Banner Wrapper End -->
  <!-- About Us area -->



<?php
// Fetch dynamic CMS data for "about" section
$about_cms = fetchFromAPI('/cms/about');
$about_data = (isset($about_cms['status']) && $about_cms['status'] === 'success' && isset($about_cms['data'])) ? $about_cms['data'] : [];

// Content fields with fallback to original hardcoded values
$heroTitle = !empty($about_data['heroTitle']) ? $about_data['heroTitle'] : 'Welcome To Ramdas Power Innovations.';
$heroSubtitle = !empty($about_data['heroSubtitle']) ? $about_data['heroSubtitle'] : 'Authorized Schneider Electric Distributor for Low Voltage Switchgears';
$intro = !empty($about_data['intro']) ? $about_data['intro'] : 'Ramdas Power Innovations (RPI) is a trusted and professionally managed electrical solution provider based in Indore, Madhya Pradesh. As an Authorized Distributor of Schneider Electric Low Voltage Switchgears, we specialize in delivering high-quality, reliable, and energy-efficient electrical distribution products that meet global standards of safety and performance.';
$description = !empty($about_data['description']) ? $about_data['description'] : 'With an unwavering commitment to excellence, strong industry experience, and a customer-first approach, RPI has become a preferred supplier for industries, commercial establishments, and infrastructure projects across the region.';
$image = !empty($about_data['image']) ? $about_data['image'] : 'ramdas.jpg';
?>

  <section class="about-section">

    <div class="about-shape"></div>

    <div class="container">

      <div class="about-wrapper">

        <!-- LEFT IMAGE -->
        <div class="about-image img-fluid">
          <img src="<?php echo htmlspecialchars($image); ?>" alt="About_Image" style="border-radius: 10px; width: 100%; max-height: 480px; object-fit: cover;">
        </div>


        <!-- RIGHT CONTENT -->
        <div class="about-content">

          <h2 class="about-title-top">ABOUT OUR COMPANY</h2>

          <h1 class="about-main-title"><?php echo htmlspecialchars($heroTitle); ?></h1>
          <?php if (!empty($heroSubtitle)): ?>
            <strong><?php echo htmlspecialchars($heroSubtitle); ?></strong><br><br>
          <?php endif; ?>

          <p>
            <?php echo nl2br(htmlspecialchars($intro)); ?>
          </p>

          <p>
            <?php echo nl2br(htmlspecialchars($description)); ?>
          </p>

          <div class="btn-group-custom">
            <a href="about.php" class="btn-custom btn-primary-custom">Read More</a>
          </div>

        </div>

      </div>
    </div>
  </section>




  <!-- 2 end -->

  <!-- new one start -->





  <div class="container-fluid ml-10">
    <section class="ramdas-why-section">
      <div class="container">

        <div class="ramdas-section-title">
          <h2>Why Choose <span>RPI</span></h2>
          <p>Delivering reliable electrical solutions with trusted expertise and strong industry experience.</p>
        </div>

        <div class="row ramdas-why-grid">

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-bolt"></i>
              </div>
              <h4>Authorized Distributor</h4>
              <p>Authorized Distributor for Schneider Electric LV switchgear ensuring genuine products.</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-boxes-stacked"></i>
              </div>
              <h4>Large Inventory</h4>
              <p>Extensive stock availability for quick and immediate product delivery.</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-tags"></i>
              </div>
              <h4>Competitive Pricing</h4>
              <p>Transparent pricing structure with the best value for your investment.</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-handshake"></i>
              </div>
              <h4>Customer Support</h4>
              <p>Dedicated and responsive support to assist customers at every stage.</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-screwdriver-wrench"></i>
              </div>
              <h4>Technical Guidance</h4>
              <p>Professional advice for selecting the right electrical products.</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="ramdas-why-card">
              <div class="ramdas-icon">
                <i class="fa-solid fa-industry"></i>
              </div>
              <h4>Industry Trust</h4>
              <p>Trusted partner for industries and contractors across Madhya Pradesh.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  </div>






  <!-- new one ends -->



  <!-- Font Awesome -->
  <!-- Make sure to include Font Awesome in your <head> for icons -->




  <section class="rpi-product-section">
    <div class="container">

      <div class="rpi-product-header">
        <h2>Our Product Portfolio</h2>
        <p>Reliable Schneider Electric low voltage solutions.</p>
      </div>

      <div class="swiper rpiProductSlider">

        <div class="swiper-wrapper">

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-bolt"></i></div>
              <h4>Power Systems</h4>
              <p>Reliable power distribution and control solutions designed to ensure safe, efficient, and uninterrupted electrical operations across industrial and commercial infrastructures.</p>
              <a href="power-system.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-cogs"></i></div>
              <h4>Power Product</h4>
              <p>High-performance low voltage switchgear and protection devices including MCCBs, MCBs, ACBs, and related components for dependable electrical protection.</p>
              <a href="power-products.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-network-wired"></i></div>
              <h4>Industrial Automation</h4>
              <p>Advanced automation and motor control solutions that improve productivity, operational efficiency, and system reliability in modern industrial environments.</p>
              <a href="industrial-automation.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-chart-line"></i></div>
              <h4>Critical Power & Cooling</h4>
              <p>Specialized solutions for uninterrupted power supply and thermal management, ensuring continuous operation of data centers and mission-critical facilities.</p>
              <a href="critical-power-and-cooling.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-industry"></i></div>
              <h4>Digital Energy</h4>
              <p>Smart energy monitoring and management systems that help industries optimize power usage, reduce energy costs, and improve operational visibility.</p>
              <a href="digital-energy.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

          <div class="swiper-slide">
            <div class="rpi-product-card">
              <div class="rpi-product-icon"><i class="fas fa-industry"></i></div>
              <h4>Home & Distribution</h4>
              <p>Safe and efficient residential and commercial electrical distribution solutions, including protection devices and smart energy management systems.</p>
              <a href="home-and-distribution.php" class="rpi-btn">Explore Now</a>
            </div>
          </div>

        </div><br><br>

        <div class="swiper-pagination"></div>

      </div>

    </div>
  </section>





  <!-- 2 -->




  <!-- new one for services ends -->




  <!-- new one start -->


  <section class="inner-page-wrapper contact-us-wrapper" style="padding: 67px 0 50px;">
    <div class="container">
      <div class="row">

        <div class="col-12 ramdas-contact-us-section-head">
          <h4>Contact <span>Us</span></h4>
        </div>

        <!-- LEFT SIDE MAP -->
        <div class="col-xl-6 col-lg-6 col-md-12 col-sm-12">
          <div class="contact-map">

            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.545001896599!2d75.90596457497008!3d22.782260879343053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631da62f44dfe1%3A0xb76224f845182eed!2sSiddharth%20Farms!5e0!3m2!1sen!2sin!4v1772870805758!5m2!1sen!2sin" width="100%" height="475" style="border:0; border-radius:10px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>

        <!-- RIGHT SIDE FORM -->
        <div class="col-xl-6 col-lg-6 col-md-12 col-sm-12">
          <div class="contact-form" style="border-radius: 10px;">
            <form id="contact-form" name="contact_form" class="default-form" method="POST">

              <div id="form-message"></div>

              <div class="row">
                <div class="col-md-6">
                  <div class="input-box">
                    <input type="text" id="name" placeholder="Your Name">
                    <div class="icon"><i class="fa fa-user"></i></div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-box">
                    <input type="email" id="email" placeholder="Email Address">
                    <div class="icon"><i class="fa fa-envelope"></i></div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <div class="input-box">
                    <input type="text" id="phone" placeholder="Phone">
                    <div class="icon"><i class="fa fa-phone"></i></div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-box">
                    <input type="text" id="company_name" placeholder="Company Name">
                    <div class="icon"><i class="fa fa-file-text"></i></div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-12">
                  <div class="input-box">
                    <textarea id="message" placeholder="Your Message.."></textarea>
                    <div class="icon"><i class="fa fa-comment"></i></div>
                  </div>
                </div>
              </div>

              <div id="submit-button" class="button-box">
                <button class="ramdas-btn" type="submit">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- new one end -->

  <!-- enquiry section start -->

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




  <!-- enquiry section ends -->

<?php
// Fetch active brands from API
$brands_api = fetchFromAPI('/brands');
$active_brands = (isset($brands_api['status']) && $brands_api['status'] === 'success' && isset($brands_api['data'])) ? $brands_api['data'] : [];
?>

  <!-- Clients Wrapper Start -->
  <?php if (!empty($active_brands)): ?>
  <div class="clinets-wrapper py-5" style="background: #fdfdfd; border-top: 1px solid #eee; margin-top: 50px;">
      <div class="container">
          <h4 class="text-center font-weight-bold mb-4" style="color: #f26b31; font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;">BRANDS WE DISTRIBUTE</h4>
          <div class="owl-carousel partners owl-theme">
              <?php foreach ($active_brands as $brand): ?>
                  <?php if (!empty($brand['logo'])): ?>
                      <div class="item" style="display: flex; flex-direction: column; justify-content: space-between; height: 260px; background: white; border: 1px solid #eee; border-radius: 12px; padding: 20px; box-shadow: 0 4px 10px rgba(0,0,0,0.02); margin: 10px; transition: all 0.3s;" onmouseover="this.style.boxShadow='0 10px 25px rgba(0,0,0,0.08)'; this.style.transform='translateY(-4px)';" onmouseout="this.style.boxShadow='0 4px 10px rgba(0,0,0,0.02)'; this.style.transform='translateY(0)';" >
                          <div>
                              <!-- Logo -->
                              <div style="height: 60px; display: flex; align-items: center; justify-content: center; background: #fafafa; border-radius: 8px; padding: 10px; margin-bottom: 15px;">
                                  <img src="<?php echo htmlspecialchars($brand['logo']); ?>" alt="<?php echo htmlspecialchars($brand['name']); ?>" style="max-height: 50px; width: auto; object-fit: contain; max-width: 100%; margin: 0 auto;">
                              </div>
                              
                              <!-- Name & Description -->
                              <div style="text-align: center;">
                                  <h5 style="font-weight: 700; font-size: 1rem; margin: 0 0 5px 0; color: #111; font-family: 'Outfit', sans-serif;"><?php echo htmlspecialchars($brand['name']); ?></h5>
                                  <?php if (!empty($brand['description'])): ?>
                                      <p style="font-size: 0.75rem; color: #666; line-height: 1.4; margin: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 35px;"><?php echo htmlspecialchars($brand['description']); ?></p>
                                  <?php else: ?>
                                      <p style="font-size: 0.75rem; color: #999; font-style: italic; margin: 0; height: 35px;">Authorized partner & solutions provider</p>
                                  <?php endif; ?>
                              </div>
                          </div>
                          
                          <!-- Web Link -->
                          <div style="text-align: center; margin-top: 15px;">
                              <?php if (!empty($brand['website'])): ?>
                                  <a href="<?php echo htmlspecialchars($brand['website']); ?>" target="_blank" rel="noopener noreferrer" style="color: #f26b31; font-weight: 700; font-size: 0.8rem; text-decoration: none; border-bottom: 1px solid transparent;" onmouseover="this.style.borderBottomColor='#f26b31';" onmouseout="this.style.borderBottomColor='transparent';">Visit Website →</a>
                              <?php else: ?>
                                  <span style="font-size: 0.65rem; color: #aaa; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Official Partner</span>
                              <?php endif; ?>
                          </div>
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