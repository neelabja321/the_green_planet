$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$publicImages = Join-Path $root 'public\images'
$cache = Join-Path $PSScriptRoot '.image-cache'
New-Item -ItemType Directory -Force -Path $publicImages, $cache | Out-Null

$sources = @{
  '01'='1497250681960-ef046c08a56e'; '02'='1416879595882-3373a0480b5b'; '03'='1501004318641-b39e6451bec6';
  '04'='1485955900006-10f4d324d411'; '05'='1545239705-1564e58b9e4a'; '06'='1520412099551-62b6bafeb5bb';
  '07'='1531058240690-006c446962d8'; '08'='1459411621453-7b03977f4bfc'; '09'='1512428813834-c702c7702b78';
  '10'='1493552152660-f915ab47ae9d'; '11'='1558618666-fcd25c85cd64'; '12'='1592924357228-91a4daadcfea';
  '13'='1590502593747-42a996133562'; '14'='1566836610593-62a64888a216'; '15'='1551893665-f843f600794e';
  '16'='1509423350716-97f9360b4e09'; '17'='1491147334573-44cbb4602074'; '18'='1463320726281-696a485928c7';
  '19'='1556228453-efd6c1ff04f6'; '20'='1533038590840-1cde6e668a91'; '21'='1591958911259-bee2173bdccc';
  '22'='1604762524889-3e2fcc145683'; '23'='1459156212016-c812468e2115'; '24'='1470058869958-2a77ade41c02';
  '25'='1493552152660-f915ab47ae9d'; '26'='1523348837708-15d4a09cfac2'; '27'='1585320806297-9794b3e4eeae';
  '28'='1598880940080-ff9a29891b85'
}

foreach ($key in $sources.Keys) {
  $destination = Join-Path $cache "$key.webp"
  if (-not (Test-Path $destination)) {
    $photo = $sources[$key]
    $url = "https://images.unsplash.com/photo-$photo`?auto=format&fit=crop&w=1400&q=76&fm=webp"
    Write-Host "Downloading source $key"
    Invoke-WebRequest -Uri $url -OutFile $destination -Headers @{ 'User-Agent'='The Green Planet website image setup' }
  }
}

$destinations = @{
  '01'=@('hero\hero-main.webp','hero\plants-hero.webp','og-cover.webp');
  '02'=@('hero\intro-main.webp','gallery\nursery.webp','services\home-garden.webp');
  '03'=@('hero\intro-detail.webp','categories\indoor.webp','plants\pothos-1.webp');
  '04'=@('hero\why-us.webp','hero\about-story.webp','gallery\setup.webp');
  '05'=@('categories\rare.webp','plants\monstera-1.webp','plants\monstera-2.webp');
  '06'=@('categories\ornamental.webp','plants\rubber-1.webp','plants\rubber-2.webp');
  '07'=@('categories\outdoor.webp','gallery\outdoor.webp','services\plant-care.webp');
  '08'=@('categories\flowering.webp','plants\bougainvillea-1.webp','gallery\flowering.webp');
  '09'=@('categories\terrace.webp','services\terrace.webp','blog\terrace-guide.webp');
  '10'=@('services\balcony.webp','blog\balcony-plants.webp','hero\contact-hero.webp');
  '11'=@('categories\vegetables.webp','plants\tomato-1.webp','plants\tomato-2.webp');
  '12'=@('plants\tomato-2.webp','blog\grow-vegetables.webp','gallery\packaging.webp');
  '13'=@('categories\fruit.webp','plants\lemon-1.webp','plants\lemon-2.webp','blog\fruit-plants.webp','gallery\fruit.webp');
  '14'=@('plants\desert-rose-1.webp','plants\bougainvillea-2.webp','services\home-garden-2.webp');
  '15'=@('plants\desert-rose-2.webp','plants\snake-2.webp','gallery\customer-3.webp');
  '16'=@('plants\areca-1.webp','plants\areca-2.webp','hero\services-hero.webp');
  '17'=@('plants\snake-1.webp','blog\indoor-beginners.webp','gallery\indoor.webp');
  '18'=@('services\consultation.webp','services\consultation-2.webp','hero\care-hero.webp');
  '19'=@('services\beginner.webp','services\beginner-2.webp','blog\care-tips.webp');
  '20'=@('hero\about-hero.webp','hero\manifesto.webp','gallery\customer-1.webp');
  '21'=@('plants\pothos-2.webp','blog\indoor-detail.webp','gallery\customer-2.webp');
  '22'=@('plants\tulsi-1.webp','plants\tulsi-2.webp','services\plant-care-2.webp');
  '23'=@('plants\monstera-3.webp','services\balcony-2.webp','gallery\indoor-2.webp');
  '24'=@('services\terrace-2.webp','blog\terrace-detail.webp','gallery\setup-2.webp');
  '25'=@('hero\intro-main-2.webp','gallery\nursery-2.webp');
  '26'=@('plants\areca-2.webp','services\home-garden-3.webp');
  '27'=@('gallery\flowering-2.webp','blog\balcony-detail.webp');
  '28'=@('hero\about-story-2.webp','gallery\packaging-2.webp')
}

foreach ($key in $destinations.Keys) {
  $source = Join-Path $cache "$key.webp"
  foreach ($relative in $destinations[$key]) {
    $target = Join-Path $publicImages $relative
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $target) | Out-Null
    Copy-Item -Force $source $target
  }
}

Write-Host "Local WebP image library is ready."
