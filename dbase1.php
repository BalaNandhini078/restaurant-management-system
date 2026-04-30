<html>
   <head>
      <meta charset="UTF-8">
      <title>search</title>
	</head>
   <body>
	       <form method="post">
	          <label>search</label>
			    <div class="search-box">
                  <input type="text" placeholder="seacrh" class="search-txt" name="name">
				  <input type="text" placeholder="seacrh" class="search-txt" name="passwd">
		          <input type="submit" name="submit"></div>
		    </form>
	   
      
   </body>
   


<?php 

 if(isset($_POST['submit']))
 {
	 $un=$_POST['name'];
	 $pass=$_POST['passwd'];
	 $link=mysqli_connect("localhost","root","","search");
	 $res=mysqli_query($link,"select * from login where username='$un';");
	 $row=mysqli_fetch_assoc($res);
	 $n=mysqli_num_rows($res);
	 if($n>0)
	 {
		 if($row['passwrd']==$pass)
		   echo"valid user";
		 else
			 echo"invalid user";
	 }
 }
 
 
  ?>
  </html>