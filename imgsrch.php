<html>
   <head>
      <meta charset="UTF-8">
      <title>search</title>
	  <script src="https://kit.fontawesome.com/2f51a8354f.js" crossorigin="anonymous">
	  </script>
	  <style>
	      body{
		     margin:0;
			 padding:0;
			 background:black;
		  }
		  
		  .search-box{
		      position:absolute;
			  top:30%;
			  left:50%;
			  transform:translate(-50%,-50%);
			  height:40px;
			  padding:10px;
		  }
		  
		.search-txt{
			     text-decoration:capitalize;
				 border:none;
				 background:none;
				 outline:no;
				 border-bottom:2px solid red;
				 padding:0;
				 float:left;
				 color:#eee;
				 font-size:16px;
				 transition:0.5s;
				 line-height:40px;
				 margin-right:20px;
				 width:220px;
			} 
           			
			
			.text
			{
				
				float:right;
				position:absolute;
				width:30%;
				left:15%;
				top:40%;
				padding:30px;
				aligm:center;
			}
			
			.text1
			{
				
				float:right;
				position:absolute;
				width:30%;
				left:50%;
				top:50%;
				padding:30px;
				aligm:center;
				color:red;
			}
			
			img
			{
				width:100%;
				right:50%;
				display:flex;
				justify-content:center;
				align-items:center;
				height:40vh;
			}
			
			
	  </style>
   </head>
   <body>
	       <form method="post">
	          <label></label>
			    <div class="search-box">
                  <input type="text" placeholder="seacrh" class="search-txt" name="search">
		          <input type="submit" name="submit"></div>
		    </form>
	   
      
   </body>
   


<?php 

 if(isset($_POST['submit']))
 {
	 $item=$_POST['search'];
	 $link=mysqli_connect("localhost","root","","search");
	 $res=mysqli_query($link,"select * from img5 where name='$item';");
	 $row=mysqli_fetch_assoc($res);
	 $n=mysqli_num_rows($res);
	 if($n>0)
	 {
		 if($row['name']==$item)
		 {
			 
			 ?>
			 <table>
			     <tr>
				    <td class="text"><img width="100px" height="100px"  src="<?php echo $row['image']; ?>" ></td>
					<td class="text1"><?php echo"<h2>combination : ".$row['combination']."</h2>"; 
					 echo"<h2>Dish Name : ".$row['name']."</h2>"; ?></td>
				 </tr>
			 </table>
			 
			 <?php
			 
		 }
		 else
			 echo"not found ";
	 }
 }
 
 
  ?>
  </html>